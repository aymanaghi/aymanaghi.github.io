#!/usr/bin/env python3
"""Static checks for the portfolio page. Standard library only.

Usage: python3 scripts/check_portfolio.py [path/to/portfolio/index.html]
Exits non-zero if any check fails.
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

PAGE = Path(sys.argv[1] if len(sys.argv) > 1 else "portfolio/index.html")
ROOT = PAGE.parent
SECTION_ORDER = ["top", "skills", "projects", "experience", "cases", "how", "education", "contact"]
SECRET_PATTERNS = [
    r"sk-[A-Za-z0-9_-]{20,}", r"AKIA[0-9A-Z]{16}", r"ghp_[A-Za-z0-9]{30,}", r"AIza[0-9A-Za-z_-]{30,}",
    r"\b\d{8,10}:[A-Za-z0-9_-]{30,}\b",  # Telegram bot token
    r"-----BEGIN [A-Z ]*PRIVATE KEY-----",
]


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links, self.assets, self.sections = set(), [], [], []
        self.meta, self.imgs_missing_alt, self.title = {}, [], ""
        self._in_title, self._in_ld, self.ld = False, False, []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            if a["id"] in self.ids:
                fail(f"duplicate id: {a['id']}")
            self.ids.add(a["id"])
        if tag == "section" and "id" in a:
            self.sections.append(a["id"])
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if tag in ("img", "script", "link") and (a.get("src") or a.get("href")):
            ref = a.get("src") or a.get("href")
            if tag != "link" or a.get("rel") in ("stylesheet", "icon", "apple-touch-icon", "preload"):
                self.assets.append(ref)
        if tag == "img" and "alt" not in a:
            self.imgs_missing_alt.append(a.get("src"))
        if tag == "meta":
            key = a.get("name") or a.get("property")
            if key:
                self.meta[key] = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            self.meta["canonical"] = a.get("href", "")
        if tag == "title":
            self._in_title = True
        if tag == "script" and a.get("type") == "application/ld+json":
            self._in_ld = True

    def handle_endtag(self, tag):
        self._in_title = self._in_title and tag != "title"
        self._in_ld = self._in_ld and tag != "script"

    def handle_data(self, data):
        if self._in_title:
            self.title += data
        if self._in_ld:
            self.ld.append(data)


errors = []


def fail(msg):
    errors.append(msg)


html = PAGE.read_text(encoding="utf-8")
p = Page()
p.feed(html)

# 1. section order
order = [s for s in p.sections if s in SECTION_ORDER]
if order != SECTION_ORDER:
    fail(f"section order is {order}, expected {SECTION_ORDER}")

# 2. internal anchors resolve
for href in p.links:
    if href.startswith("#") and len(href) > 1 and href[1:] not in p.ids:
        fail(f"broken anchor: {href}")

# 3. local assets exist (also inside the CSS)
css = (ROOT / "assets/portfolio.css").read_text(encoding="utf-8")
css_refs = [f"assets/{u}" for u in re.findall(r"url\(([^)\"']+)\)", css)]
for ref in p.assets + css_refs:
    if ref.startswith(("http:", "https:", "data:", "mailto:", "#")):
        continue
    # Cache-busting queries and fragments aren't part of the on-disk filename.
    if not (ROOT / urlsplit(ref).path).is_file():
        fail(f"missing local file: {ref}")

# 4. SEO metadata
for key in ["description", "canonical", "og:title", "og:description", "og:image", "og:url", "twitter:card"]:
    if not p.meta.get(key):
        fail(f"missing meta: {key}")
if not (20 <= len(p.title) <= 70):
    fail(f"title length {len(p.title)} outside 20-70: {p.title!r}")
if not (70 <= len(p.meta.get("description", "")) <= 260):
    fail("meta description length looks wrong")
try:
    ld = json.loads("".join(p.ld))
    assert ld["mainEntity"]["@type"] == "Person"
except Exception as exc:  # noqa: BLE001
    fail(f"JSON-LD invalid: {exc}")

# 5. accessibility basics
for src in p.imgs_missing_alt:
    fail(f"img without alt: {src}")

# 6. content requirements
for needle in ["Tbilisi", "Germany", "United Arab Emirates", "Lebanon"]:
    if needle not in html:
        fail(f"missing location text: {needle}")
if "__CONTACT_EMAIL__" in html:
    fail("contact email placeholder __CONTACT_EMAIL__ has not been filled in")

# 7. no secrets in shipped files
for f in [PAGE, ROOT / "assets/portfolio.js", ROOT / "assets/portfolio.css"]:
    text = f.read_text(encoding="utf-8")
    for pat in SECRET_PATTERNS:
        if re.search(pat, text):
            fail(f"possible secret ({pat}) in {f}")

# 8. no third-party runtime dependencies
for ref in p.assets:
    if ref.startswith(("http:", "https:")):
        fail(f"external runtime asset: {ref}")

print(f"checked {PAGE}: {len(p.links)} links, {len(p.ids)} ids, {len(p.assets)} assets")
if errors:
    print("FAILED:")
    for e in errors:
        print("  -", e)
    sys.exit(1)
print("all checks passed")
