# aymanaghi.github.io

Two static sites published from this repository with GitHub Pages:

| Path | What it is | Audience |
|---|---|---|
| [`/`](https://aymanaghi.github.io/) | **Stinger Automation**: services, pricing and bots for businesses | Clients |
| [`/portfolio/`](https://aymanaghi.github.io/portfolio/) | **Ayman Naghi engineering portfolio**: skills, projects, experience, CV | Recruiters, employers, technical clients |

No framework and no build step: plain HTML, CSS and JavaScript. Push to `main` and GitHub Pages republishes in about a minute.

## Laptop fund (`/laptop/`)

A small personal motivation dashboard ("Operation ThinkPad") for saving up for a ThinkPad T16g Gen 3. It's not linked from the portfolio and is kept out of search engines (`noindex` + `robots.txt`).

**Add a deposit:** edit `laptop/fund.json` (on github.com, the GitHub mobile app or locally) and add a line to `deposits`:

```json
"deposits": [
  { "date": "2026-12-05", "amount": 200, "note": "K-Imports retainer" },
  { "date": "2026-12-20", "amount": 50, "type": "out", "note": "Emergency" }
]
```

Use `"type": "out"` for money taken back out. Change `goal` if the price changes. The page recalculates everything (total, % saved, parts unlocked, fun math) when it loads.

## Repository layout

```
.
├── index.html, styles.css, main.js   # client-services site (root)
├── assets/                           # root site fonts, images, QR script
├── laptop/                           # personal laptop-fund dashboard (index.html, fund.json, bee.png)
├── portfolio/
│   ├── index.html                    # portfolio page (all content lives here)
│   └── assets/
│       ├── portfolio.css             # design system + print (CV) stylesheet
│       ├── portfolio.js              # project filters, CV print button, footer year
│       ├── fonts/                    # self-hosted Geist + Geist Mono (OFL licence included)
│       └── img/                      # avatar, favicon, apple-touch-icon, Open Graph image
├── scripts/check_portfolio.py        # static checks (stdlib only)
├── .github/workflows/portfolio-check.yml  # runs the checks on every push to portfolio/
├── sitemap.xml, robots.txt
└── .nojekyll                         # serve files as-is (no Jekyll processing)
```

## Portfolio: page structure

Sections appear in this order. The check script enforces it.

1. **Hero** (`#top`): name, roles, intro, contact buttons, profile card, quick facts
2. **Technical skills** (`#skills`): build-flow strip and six skill categories; every skill links to the project where it's used
3. **Selected engineering projects** (`#projects`): K-Imports, Dubai Leads System, GTG Real Estate CRM, Telegram bots & integrations, Lebanon Vehicle Database Explorer, plus "More client & open-source work" (including the live Nutre by Judy client website)
4. **Professional experience** (`#experience`)
5. **Case studies** (`#cases`)
6. **How I work** (`#how`)
7. **Education & certifications** (`#education`)
8. **Contact** (`#contact`), including international availability for Germany, UAE, Lebanon and Georgia (Tbilisi) (`#coverage`)

Each project has a descriptive anchor you can share directly, e.g. `/portfolio/#k-imports-vehicle-import-platform`, `#dubai-leads-system`, `#gtg-real-estate-crm`, `#telegram-bots-and-integrations` and `#lebanon-vehicle-database-explorer`.

## Editing the portfolio

- **Text and projects:** edit `portfolio/index.html`. Each project is an `<article class="project" id="...">` with Problem, Contribution, Architecture and Status blocks.
- **Colours and spacing:** CSS variables at the top of `portfolio/assets/portfolio.css`.
- **CV / PDF:** the "CV (PDF)" button prints the page with the `@media print` rules at the bottom of the CSS (light, compact layout).
- **Social preview image:** `portfolio/assets/img/og-ayman-naghi.png` (1200×630). Regenerate it if your title changes.
- **Content rule:** only real projects, clients and results. Mark work in progress as "In development".

## SEO

- Title, meta description, canonical URL, Open Graph and Twitter card tags in `portfolio/index.html`
- Schema.org `ProfilePage` + `Person` JSON-LD (skills, languages, work locations, IBM credential, profile links)
- `sitemap.xml` lists both pages; `robots.txt` allows everything except `/scripts/`
- After changes, resubmit the sitemap in [Google Search Console](https://search.google.com/search-console)

## Checks

```bash
python3 scripts/check_portfolio.py portfolio/index.html
```

This verifies section order, internal anchors, local files (including fonts referenced in CSS), SEO tags, JSON-LD, image alt text, the required locations, no leftover placeholders, no secrets and no third-party runtime assets. The same check runs in GitHub Actions on every push that touches the portfolio.

To preview locally (fonts need a web server, not `file://`):

```bash
python3 -m http.server 8000
# open http://localhost:8000/portfolio/
```

## Deployment

**GitHub Pages (current):** Settings → Pages → *Deploy from a branch* → `main` / root. Every push to `main` goes live.

**Hostinger (optional alternative):** the portfolio is fully static, so no build is needed.
1. hPanel → Websites → your domain → **File Manager** → open `public_html/`.
2. Upload the *contents* of `portfolio/` (`index.html` and the `assets/` folder) into `public_html/`, or into `public_html/portfolio/` to keep the same URL path.
3. Update the canonical URL, `og:url`, `og:image` and JSON-LD URLs in `index.html` to the new domain, and add the new URL to a `sitemap.xml` in `public_html/`.
4. In hPanel → **SSL**, make sure SSL is active, then force HTTPS.

## Licences

Geist and Geist Mono fonts © Vercel, SIL Open Font License 1.1 (`portfolio/assets/fonts/OFL-Geist.txt`).
