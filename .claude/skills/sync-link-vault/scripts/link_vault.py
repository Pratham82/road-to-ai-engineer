#!/usr/bin/env python3
"""Pull new links from Link Vault collections into resources/*.md.

Standard library only. Needs LINK_VAULT_TOKEN, a personal API token (lv_...) from
https://links.pratham82.in/tokens.

  link_vault.py sync [--dry-run]        append new collection links to the markdown files
  link_vault.py candidates [--days 14]  recent AI/maths links that are in no synced collection
  link_vault.py add NAME ID [ID ...]    put links into a collection
"""

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

API_URL = os.environ.get("LINK_VAULT_API_URL") or "https://links-api.hetzner.pratham82.in"
ROOT = Path(__file__).resolve().parents[4]
IGNORE_FILE = ROOT / "resources" / "link-vault-ignore.txt"
COLLECTIONS = {
    "AI Courses": ROOT / "resources" / "ai-learning-courses.md",
    "Maths for AI": ROOT / "resources" / "math-for-ai.md",
}
CANDIDATE_TAGS = {
    "ai-ml", "llm", "ai-agent", "math", "mathematics", "statistics", "inference",
    "embeddings", "transformers", "neural-networks", "prompt-engineering", "rag",
}
START = "<!-- link-vault:new:start -->"
END = "<!-- link-vault:new:end -->"
HEADING = "## New from Link Vault"
URL_RE = re.compile(r"https?://[^\s<>)\]]+")
TRACKING = re.compile(r"^(utm_.*|fbclid|gclid|igsh|igshid|si|s|ref)$")


class VaultError(Exception):
    """Something the user can act on; shown without a traceback."""


def request(path, body=None):
    token = os.environ.get("LINK_VAULT_TOKEN", "").strip()
    if not token:
        raise VaultError("LINK_VAULT_TOKEN is not set. Make a token at https://links.pratham82.in/tokens")
    req = urllib.request.Request(
        API_URL.rstrip("/") + path,
        data=None if body is None else json.dumps(body).encode(),
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "road-to-ai-engineer-sync",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as res:
            return json.load(res)
    except urllib.error.HTTPError as exc:
        hint = " (token invalid or revoked?)" if exc.code == 401 else ""
        raise VaultError(f"Link Vault answered {exc.code} for {path}{hint}") from None
    except (urllib.error.URLError, TimeoutError) as exc:
        raise VaultError(f"Could not reach Link Vault: {exc}") from None


def link_key(url):
    """One key per page, so the same post or video matches however its URL is written."""
    parts = urllib.parse.urlsplit(url)
    host = (parts.hostname or "").removeprefix("www.").removeprefix("m.")
    path = parts.path.rstrip("/")
    query = urllib.parse.parse_qs(parts.query)
    if host in ("x.com", "twitter.com"):
        status = re.search(r"/status/(\d+)", path)
        return f"x:{status[1]}" if status else f"x.com{path}".lower()
    if host == "t.co":
        return f"t.co{path}"  # its query string never changes where it goes
    if host == "youtu.be":
        return f"yt:{path.strip('/')}"
    if host == "youtube.com" and path == "/watch" and "v" in query:
        return f"yt:{query['v'][0]}"
    if host == "youtube.com" and path == "/playlist" and "list" in query:
        return f"yt-list:{query['list'][0]}"
    kept = sorted((k, v) for k, v in query.items() if not TRACKING.match(k))
    return f"{host}{path}" + (f"?{urllib.parse.urlencode(kept, doseq=True)}" if kept else "")


def clean_url(url):
    """The URL without tracking, safe inside a markdown link. None if it isn't a web link."""
    parts = urllib.parse.urlsplit(url)
    if parts.scheme not in ("http", "https") or not parts.hostname:
        return None
    if parts.hostname.removeprefix("www.") in ("x.com", "twitter.com") and "/status/" in parts.path:
        query = ""
    else:
        pairs = urllib.parse.parse_qsl(parts.query, keep_blank_values=True)
        query = urllib.parse.urlencode([(k, v) for k, v in pairs if not TRACKING.match(k)])
    clean = urllib.parse.urlunsplit((parts.scheme, parts.netloc, parts.path, query, ""))
    return urllib.parse.quote(clean, safe=":/?#@!$&'*+,;=%~")


def clean_title(link):
    # Titles are other people's text: keep them on one line and stop them making markdown or HTML.
    title = re.sub(r"\s+", " ", link.get("title") or "").strip()
    title = re.sub(r"\s*https?://t\.co/\w+", "", title).strip() or link["url"]
    if len(title) > 160:
        title = title[:157].rstrip() + "..."
    title = title.replace("<", "&lt;").replace(">", "&gt;")
    return re.sub(r"([\\`*_\[\]])", r"\\\1", title)


def known_keys(*texts):
    return {link_key(url) for text in texts for url in URL_RE.findall(text)}


def link_keys(link):
    return {link_key(link[f]) for f in ("url", "normalized_url") if link.get(f)}


def new_entries(links, known):
    """Markdown lines for links not in `known`. Adds what it takes to `known`."""
    lines = []
    for link in links:
        keys, url = link_keys(link), clean_url(link["url"])
        if url is None or keys & known:
            continue
        known |= keys
        lines.append(f"- [{clean_title(link)}]({url}) (saved {link['shared_at'][:10]})")
    return lines


def insert_entries(text, lines):
    """Append lines to the managed section, making it at the end of the file if missing."""
    if not lines:
        return text
    if START in text and END in text:
        head, tail = text.split(END, 1)
        return head.rstrip("\n") + "\n" + "\n".join(lines) + "\n" + END + tail
    return (
        text.rstrip("\n")
        + f"\n\n{HEADING}\n\nAdded automatically; not sorted into the sections above yet.\n\n"
        + START + "\n" + "\n".join(lines) + "\n" + END + "\n"
    )


def find_collections():
    by_name = {c["name"].casefold(): c for c in request("/collections")}
    missing = [name for name in COLLECTIONS if name.casefold() not in by_name]
    if missing:
        raise VaultError(f"No such collection in Link Vault: {', '.join(missing)}")
    return {name: by_name[name.casefold()] for name in COLLECTIONS}


def sync(dry_run):
    ignored = IGNORE_FILE.read_text() if IGNORE_FILE.exists() else ""
    # Fetch everything first, so a failure halfway leaves no file changed.
    fetched = {n: request(f"/collections/{c['id']}")["links"] for n, c in find_collections().items()}
    for name, links in fetched.items():
        path = COLLECTIONS[name]
        text = path.read_text()
        lines = new_entries(links, known_keys(text, ignored))
        print(f"{name}: {len(links)} in vault, {len(lines)} new")
        if dry_run:
            print("\n".join(lines))
        elif lines:
            path.write_text(insert_entries(text, lines))


def candidates(days):
    in_collections = set()
    for found in find_collections().values():
        in_collections |= {x["id"] for x in request(f"/collections/{found['id']}")["links"]}
    since = (datetime.now(timezone.utc) - timedelta(days=days)).isoformat()
    offset = 0
    while True:
        query = urllib.parse.urlencode({"from": since, "limit": 200, "offset": offset})
        page = request(f"/links?{query}")
        for link in page["items"]:
            if link["id"] not in in_collections and CANDIDATE_TAGS & set(link["tags"]):
                print(json.dumps({k: link[k] for k in ("id", "title", "url", "description", "tags")}, ensure_ascii=False))
        offset += len(page["items"])
        if not page["items"] or offset >= page["total"]:
            return


def add(name, ids):
    found = {n.casefold(): c for n, c in find_collections().items()}.get(name.casefold())
    if found is None:
        raise VaultError(f"Pick one of: {', '.join(COLLECTIONS)}")
    detail = request(f"/collections/{found['id']}/links", {"link_ids": ids})
    print(f"{detail['name']}: now {detail['link_count']} links")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("sync").add_argument("--dry-run", action="store_true")
    commands.add_parser("candidates").add_argument("--days", type=int, default=14)
    adder = commands.add_parser("add")
    adder.add_argument("name")
    adder.add_argument("ids", nargs="+")
    args = parser.parse_args()
    try:
        if args.command == "sync":
            sync(args.dry_run)
        elif args.command == "candidates":
            candidates(args.days)
        else:
            add(args.name, args.ids)
    except VaultError as exc:
        sys.exit(f"error: {exc}")


if __name__ == "__main__":
    main()
