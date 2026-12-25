"""Run: python3 -m unittest discover -s .claude/skills/sync-link-vault/scripts"""

import unittest

import link_vault as lv


def link(url, title="T", **extra):
    return {"url": url, "normalized_url": url, "title": title, "shared_at": "2026-12-25T10:00:00Z", **extra}


class LinkVaultTest(unittest.TestCase):
    def test_same_page_same_key(self):
        for a, b in [
            ("https://x.com/a/status/12?s=09", "https://x.com/i/status/12"),
            ("https://youtu.be/abc?si=x", "https://www.youtube.com/watch?v=abc&t=5"),
            ("https://t.co/Ab?ssr=true", "https://t.co/Ab"),
            ("https://www.site.com/a/?utm_source=q", "https://site.com/a"),
        ]:
            self.assertEqual(lv.link_key(a), lv.link_key(b))
        self.assertNotEqual(lv.link_key("https://a.com/?id=1"), lv.link_key("https://a.com/?id=2"))
        self.assertNotEqual(
            lv.link_key("https://youtube.com/playlist?list=A"), lv.link_key("https://youtube.com/playlist?list=B")
        )

    def test_known_and_repeated_links_are_skipped(self):
        known = lv.known_keys("- [x](https://x.com/i/status/1) and [y](https://a.com/b).")
        links = [link("https://x.com/me/status/1?s=9"), link("https://a.com/b/"), link("https://n.com"), link("https://n.com/")]
        self.assertEqual(lv.new_entries(links, known), ["- [T](https://n.com) (saved 2026-12-25)"])

    def test_resolved_short_link_is_known(self):
        short = link("https://t.co/abc", normalized_url="https://a.com/b")
        self.assertEqual(lv.new_entries([short], lv.known_keys("https://a.com/b")), [])

    def test_hostile_text_stays_text(self):
        bad = link("https://a.com/x)y(z", "a](https://evil.com)\n# <b>hi")
        (line,) = lv.new_entries([bad], set())
        self.assertNotIn("\n", line)
        self.assertNotIn("<b>", line)
        self.assertIn("\\](", line)
        self.assertIn("(https://a.com/x%29y%28z)", line)
        self.assertEqual(lv.new_entries([link("javascript:alert(1)")], set()), [])

    def test_insert_makes_then_extends_the_section(self):
        once = lv.insert_entries("# Doc\n", ["- one"])
        twice = lv.insert_entries(once, ["- two"])
        self.assertEqual(twice.count(lv.HEADING), 1)
        self.assertIn(f"{lv.START}\n- one\n- two\n{lv.END}", twice)
        self.assertEqual(lv.insert_entries(once, []), once)


if __name__ == "__main__":
    unittest.main()
