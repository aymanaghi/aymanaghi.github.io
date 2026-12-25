<a href="https://aymanaghi.github.io/"><img src="assets/stinger-automation.png" width="460" alt="Stinger Automation — Google profiles, ads, bots and workflows"></a>

[Services & pricing](https://aymanaghi.github.io/#offers) · [Selected work](https://aymanaghi.github.io/#work) · [Book a free audit](https://aymanaghi.github.io/#brief) · [Engineering portfolio](https://aymanaghi.github.io/portfolio/)

I’m **Ayman Naghi**, also known as **Stinger**. I build software for businesses, from dealership inventory systems to Telegram bots that handle bookings.

## Two pages, one theme

| Page | Where to edit |
| --- | --- |
| [Stinger Automation](https://aymanaghi.github.io/) | `index.html` for services, prices, projects, FAQs and the audit form. `styles.css` and `main.js` handle the layout and interactions. |
| [Engineering portfolio](https://aymanaghi.github.io/portfolio/) | `portfolio/index.html` for skills, projects, experience and case studies. `portfolio/assets/portfolio.js` handles project filters and the printable CV. |

Both pages use the same dot-matrix lettering, red TrackPoint, ThinkPad icon and Beirut clock. The light or dark preference follows you between pages on the same device.

## Run locally

From the repository root, run the following commands.

```sh
python3 scripts/check_portfolio.py portfolio/index.html
python3 -m http.server 8000
```

Open [the homepage](http://localhost:8000/) or [the portfolio](http://localhost:8000/portfolio/). Both use plain HTML, CSS and JavaScript. GitHub Pages publishes the root of `main` directly.

<details>
<summary>Editing and release notes</summary>

### Services

- Keep each quote link’s `data-need` value identical to its option in the brief form. The form opens a draft in the visitor’s email app.
- Payment methods live in `main.js`. The browser generates QR codes locally with `assets/js/qrcode.js`. Check the network and address against the invoice after edits.

### Portfolio

- Keep project IDs stable so shared links like [K-Imports](https://aymanaghi.github.io/portfolio/#k-imports-vehicle-import-platform) still work. Label unfinished projects as in development.
- The CV button opens the print dialog. Review the print layout in `portfolio/assets/portfolio.css` when changing the page structure.
- GitHub Actions runs `scripts/check_portfolio.py` on portfolio changes. It checks section order, links, assets, metadata and structured data.

### Shared assets

- Edit the palette, typography and responsive navigation in `portfolio/assets/portfolio.css`. Both pages use `stinger.theme` in local storage and load their avatar and icons from `portfolio/assets/img/`.
- After changing a versioned stylesheet or script, update its `?v=` value wherever it appears. Use the first eight characters of the Git blob ID, for example `git hash-object styles.css`.
- Social previews use `assets/stinger-automation.png` and `portfolio/assets/img/stinger-portfolio.png`. Both are 1200 × 630.
- To host the portfolio separately, upload the contents of `portfolio/` to the destination directory. Update the canonical, social preview and JSON-LD URLs, check the sitemap and enable HTTPS.

</details>

<details>
<summary>Operation ThinkPad</summary>

The separate dashboard in `laptop/` reads `laptop/fund.json` on load. Set the target with `goal`. Append a dated entry with an amount and optional note to `deposits`. Use `"type": "out"` for a withdrawal. The dashboard recalculates the total and progress automatically.

The dashboard is unlisted but its files are public. Keep personal details out of the notes.

</details>

<img src="portfolio/assets/img/thinkpad.svg" alt="" width="28"> <samp>stinger@fedora</samp> · Geist and Geist Mono © Vercel, [SIL Open Font License 1.1](portfolio/assets/fonts/OFL-Geist.txt)
