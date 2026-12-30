#!/usr/bin/env python3
"""Write site/src/data.json from the repo's Markdown.

The resource library and the interview topics are read from the Markdown files,
so links added there (by hand or by the Link Vault sync) show up on the next
build. Phase and track copy lives in src/content.ts. Standard library only.
Runs by itself before `npm run dev` and `npm run build`.
"""
import json
import re
import subprocess
from pathlib import Path
from urllib.parse import urlparse

SITE = Path(__file__).resolve().parent
ROOT = SITE.parent
# Read first, in this order: when a link appears twice, the first one wins.
MAIN = [
    "courses.md",
    "playlists.md",
    "resources.md",
    "resources/math-for-ai.md",
    "resources/ai-learning-courses.md",
]
NOT_RESOURCES = {"README.md", "CLAUDE.md", "AGENTS.md"}


def sources():
    """MAIN, then every other Markdown file that can hold learning links."""
    found = [
        *ROOT.glob("*.md"),
        *ROOT.glob("resources/**/*.md"),
        *ROOT.glob("roadmaps/**/*.md"),
        *ROOT.glob("study-tracker/docs/*.md"),
    ]
    paths = sorted(p.relative_to(ROOT).as_posix() for p in found)
    return MAIN + [p for p in paths if p not in MAIN and p not in NOT_RESOURCES]


LINK = re.compile(r"\[((?:\\.|[^\[\]\\])+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)")
# Interview sections that are about the repo owner, not the reader.
PERSONAL = ("Personal projects", "Certifications", "Behavioral")

# First match wins, tested on the title and then on the section headings.
TOPICS = [
    ("agents", r"agent|harness|langgraph|langchain|crewai|\bmcp\b|model context|claude|n8n|loop engineering|pi school|langsmith"),
    ("math", r"\bmath|algebra|calculus|probabilit|statistics|derivative|integrals|\blimits\b|3blue1brown — ess"),
    ("llm", r"llm|language model|language understanding|transformer|\brag\b|retrieval|prompt|\bgpt|\bnlp\b|fine-?tun|lora|\bbert\b|attention is|generative ai|genai|reasoning model|reasoning from|inference|foundation models|openai|pinecone|unsloth|braintrust"),
    ("dl", r"deep learning|neural|pytorch|vision|deep generative|diffusion|tinyml|karpathy|howard|\bcuda|zero to hero"),
    ("ml", r"machine learning|\bml\b|statquest|statistical learning|reinforcement|\brl course|kaggle|mlops"),
]


def topic(title, heads, path):
    if path.endswith("math-for-ai.md") or "Math resources" in heads:
        return "math"
    for text in (title, " / ".join(reversed(heads))):
        for key, pattern in TOPICS:
            if re.search(pattern, text, re.I):
                return key
    for key, pattern in TOPICS:
        if re.search(pattern, Path(path).stem.replace("-", " "), re.I):
            return key
    return "general"


def kind(url, heads, path):
    section = " / ".join(heads).lower()
    if not url:
        return "Paper" if "papers" in section else "Book" if "book" in section else "Course"
    host = urlparse(url).netloc.removeprefix("www.")
    if host in ("youtube.com", "youtu.be"):
        return "Video"
    if host == "github.com":
        return "Repo"
    if host in ("x.com", "instagram.com", "reddit.com", "medium.com", "lnkd.in"):
        return "Post"
    if "book" in section:
        return "Book"
    if path == "courses.md" or ("ai-learning-courses" in path and "company" not in section):
        return "Course"
    if host.startswith(("ocw.", "web.stanford")):
        return "Course"
    return "Site"


def plain(text):
    text = LINK.sub(r"\1", text)
    text = re.sub(r"\\(.)", r"\1", text)
    text = re.sub(r"\*\*|__|`|(?<!\w)[*_]|[*_](?!\w)", "", text)
    return re.sub(r"\s*pic\.twitt\S*|\s+", lambda m: "" if "pic" in m[0] else " ", text).strip()


def url_key(url):
    p = urlparse(url)
    video = re.search(r"(?:list=|[?&]v=|youtu\.be/)([\w-]+)", url) if "youtu" in p.netloc else None
    if video:
        playlist = re.search(r"list=([\w-]+)", url)
        return playlist[1] if playlist else video[1]
    post = re.search(r"/status/(\d+)", p.path)
    return post[1] if post else p.netloc.removeprefix("www.") + p.path.rstrip("/")


def items_in(path):
    heads, rows = ["", ""], (ROOT / path).read_text(encoding="utf-8").splitlines()
    # Join wrapped bullet lines.
    lines = []
    for row in rows:
        if lines and row.startswith("  ") and lines[-1].startswith("- ") and not row.strip().startswith("- "):
            lines[-1] += " " + row.strip()
        else:
            lines.append(row)
    for line in lines:
        if m := re.match(r"(#{2,3}) (.+)", line):
            heads = [m[2], ""] if len(m[1]) == 2 else [heads[0], m[2]]
            continue
        if heads[1].startswith("Best books") and line.startswith("| **"):
            title, author, note = [plain(c) for c in line.strip("| ").split("|")]
            yield {"t": title, "n": f"{author}. {note}", "u": "", "heads": heads}
            continue
        m = re.match(r"(?:- |\d+\. )(.+)", line)
        if not m:
            continue
        added = re.search(r"\(saved (\d{4}-\d\d-\d\d)\)$", m[1])
        body = re.sub(r"[^.]*: \[[^\]]+\]\((?!http)[^)]+\)\.?$", "", m[1])  # "See also: another file here"
        body = re.sub(r"\s*(?:— )?Saved from .*$|\s*\(saved [\d-]+\)$|\s*(?:— )?[Ss]ame post\.$", "", body)
        if heads[1] == "By topic":
            area, _, books = body.partition(":** ")
            for book in books.rstrip(".").split(" · "):
                name, _, author = plain(book).partition(" (")
                yield {"t": name, "n": author.rstrip(")"), "u": "", "heads": [area + " books", ""]}
            continue
        for part in body.split(" · "):
            links = [(plain(t), u) for t, u in LINK.findall(part) if u.startswith("http")]
            if not links:
                if LINK.search(part):
                    continue  # only points at another file in this repo
                name, _, note = plain(part).partition(" — ")
                if name == "3Blue1Brown":
                    name, note = "Essence of Calculus (3Blue1Brown)", ""
                yield {"t": name, "n": note, "u": "", "heads": heads}
                continue
            first = LINK.search(part)
            while not first[2].startswith("http"):
                first = LINK.search(part, first.end())
            before = plain(part[: first.start()])
            note = plain(LINK.sub("", part[first.end():], count=0) if len(links) > 1 else part[first.end():])
            note = re.sub(r"\s*\((also in|from the Reddit)[^)]*\)|\(\s*\)|\band (its|the)\s*$", "", note)
            note = re.sub(r"^\(([^()]*)\)", r"\1", note.strip(" —.,")).strip(" —.,")
            yield {
                "t": f"{before} {links[0][0]}".strip(),
                "n": note if len(note) > 2 else "",
                "u": links[0][1],
                "x": [{"t": t, "u": u} for t, u in links[1:]],
                "new": added[1] if added else "",
                "heads": heads,
            }


def other_links(path):
    """Links outside bullet lists (tables, paragraphs, bare URLs), for a last pass."""
    head = ""
    for line in (ROOT / path).read_text(encoding="utf-8").splitlines():
        if m := re.match(r"#{1,6} (.+)", line):
            head = re.sub(r"^(Step|Phase) \d+\W+|\s*\([^)]*\)$", "", plain(m[1]))
        # Skip where a link was found: that is a credit, not a resource.
        line = re.split(r"(?:saved|curated|personalized) from\b", line, flags=re.I)[0]
        for m in LINK.finditer(line):
            title, url = plain(m[1]), m[2]
            if not url.startswith("http"):
                continue
            after = plain(re.split(r"[|·\[]", line[m.end():])[0]).strip(" :—.,()")
            if after.count("(") != after.count(")"):  # cut out of a longer sentence
                after = ""
            if re.fullmatch(r"[a-z][^./]*", title):  # "course site" says little alone
                title = f"{head.split(',')[0]}: {title}"
            yield {"t": title, "n": after or head, "u": url, "heads": [head, ""]}
        for url in re.findall(r"https?://[^\s<>()\[\]|`\"']+", LINK.sub("", line)):
            url = url.rstrip(".,;:*_")
            yield {"t": re.sub(r"^https?://(www\.)?|/$", "", url), "n": head, "u": url, "heads": [head, ""]}


def library():
    seen, titles, out = {}, set(), []
    main = [(path, it) for path in MAIN for it in items_in(path)]
    rest = [(path, it) for path in sources() for it in other_links(path)]
    for path, it in main + rest:
        heads = it.pop("heads")
        short = re.sub(r"\W+", "", it["t"].lower())
        key = url_key(it["u"]) if it["u"] else short
        if "Pratham82/road-to-ai-engineer" in it["u"]:
            continue
        if key in seen or (not it["u"] and short in titles):
            old = seen.get(key)
            if old and not old["n"]:
                old["n"] = it["n"]
            continue
        titles.add(short)
        it["k"] = kind(it["u"], heads, path)
        it["p"] = topic(it["t"], heads, path)
        seen[key] = it
        for extra in it.get("x", []):
            seen.setdefault(url_key(extra["u"]), it)
        out.append(it)
    # A book listed by name and again with a link: keep one, with the link.
    books = {}
    for it in out:
        if it["k"] == "Book":
            name = re.sub(r"\W+", "", re.sub(r"\s*\([^)]*\.\w+[^)]*\)| by .*", "", it["t"]).lower())
            if name not in books or (it["u"] and not books[name]["u"]):
                books[name] = it
    kept = [i for i in out if i["k"] != "Book" or any(i is b for b in books.values())]
    return [
        {
            "title": i["t"],
            "note": i["n"],
            "url": i["u"],
            "kind": i["k"],
            "topic": i["p"],
            "extra": [{"title": x["t"], "url": x["u"]} for x in i.get("x", [])],
            "added": i.get("new", ""),
        }
        for i in kept
    ]


def interview():
    text = (ROOT / "study-tracker/interview-prep/README.md").read_text(encoding="utf-8")
    out = []
    for block in re.split(r"^## \d+\. ", text, flags=re.M)[1:]:
        name = plain(block.splitlines()[0])
        count = len(re.findall(r"^\s*- \[[ x]\]", block, flags=re.M))
        if count and not name.startswith(PERSONAL):
            out.append({"title": name.replace(" (your edge)", ""), "count": count})
    return out


def last_updated():
    """Date of the last commit that touched a source file, or "" without full git history."""
    shallow = ["git", "rev-parse", "--is-shallow-repository"]
    if subprocess.run(shallow, cwd=ROOT, capture_output=True, text=True).stdout.strip() != "false":
        return ""  # a shallow clone (Vercel, unless VERCEL_DEEP_CLONE is set) gives a wrong date
    cmd = ["git", "log", "-1", "--format=%cs", "--", *sources()]
    return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True).stdout.strip()


def main():
    data = {"library": library(), "interview": interview(), "updated": last_updated()}
    blob = json.dumps(data, ensure_ascii=False, indent=1)
    (SITE / "src/data.json").write_text(blob + "\n", encoding="utf-8")
    print(f"{len(data['library'])} resources, {sum(i['count'] for i in data['interview'])} interview questions")


if __name__ == "__main__":
    main()
