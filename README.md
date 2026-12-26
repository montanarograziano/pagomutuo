<div align="center">

<img src="icon-512.png" width="96" height="96" alt="PagoMutuo logo">

# PagoMutuo

**A fast, private Italian mortgage calculator.**

Ammortamento alla francese, tasso fisso. No build step, runtime dependencies, or tracking.

[![Live demo](https://img.shields.io/badge/demo-montanarograziano.github.io%2Fpagomutuo-3a7d5e?style=flat-square)](https://montanarograziano.github.io/pagomutuo/)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-3a7d5e?style=flat-square)
![Vanilla JavaScript](https://img.shields.io/badge/JavaScript-vanilla-3a7d5e?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-installable%20%2B%20offline-3a7d5e?style=flat-square)
![Privacy](https://img.shields.io/badge/data-stays%20in%20your%20browser-3a7d5e?style=flat-square)

</div>

---

## What it is

PagoMutuo answers the questions you actually ask before signing a mortgage: *what is the monthly payment, how much interest will I really pay, can I afford it, is it smarter to buy or keep renting, and what happens if I pay some of it back early?*

The core UI, styles, calculations, and hand-rolled SVG charts live in `index.html`; `sw.js`, the manifest, and icons add offline/PWA support. There is no build step, runtime dependency, tracking, backend, or third-party request. Your numbers never leave the browser.

> **Live site:** <https://montanarograziano.github.io/pagomutuo/>

## Screenshots

<p>
  <img src="docs/readme/result.png" width="400" alt="Result card for a 240,000 euro loan at 3.20% over 25 years: monthly payment of 1,163.23 euro, affordability at 33.24% of income, total interest and total cost">
  <img src="docs/readme/amortization.png" width="400" alt="Amortization section: stacked area chart of principal versus interest per year, above a yearly breakdown table">
</p>

## Features

**Core calculator**

- One field is auto-derived from the other two: pick whether to compute **importo finanziato**, **LTV**, or **costo immobile**
- Monthly payment (rata), total interest, average yearly interest, interest-to-principal ratio, montante, and effective annual rate (TAE)
- Upfront outlay (anticipo) in euro and as a share of the property price

**Affordability**

- Optional net monthly income input flags the rata against the usual bank thresholds (green under 30%, warning 30 to 35%, over-limit above 35%)

**Piano di ammortamento**

- Stacked-area chart of quota capitale vs quota interessi, with month / quarter / semester / year granularity
- Tap or hover to inspect any period; full breakdown table with per-period and total figures

**Estinzione anticipata parziale**

- Model a recurring monthly extra and/or a one-off lump sum at a chosen year
- See the new (shorter) duration, how much time you shave off, and the interest you save, plus a residual-debt comparison chart

**Affitto vs Acquisto**

- Net-worth-at-horizon model comparing buying against renting-and-investing-the-difference
- Buy-side assumptions are pre-filled from the main calculator but fully editable in isolation, so the main result never changes
- Net-worth trajectory and a breakdown of where every euro goes over the horizon

**Quality of life**

- Light / dark / auto themes
- Inputs persisted per device
- Shareable scenario links (encoded in the URL hash)
- Collapsible analysis sections
- Installable PWA that works offline

Accessory purchase costs (notary, taxes, agency) and the full TAEG are deliberately **out of scope**. For those, the page links to [CasaNinja](https://casaninja.it/calcolatore).

## How to use it

1. Open the [live demo](https://montanarograziano.github.io/pagomutuo/) (or run it locally, see below).
2. In **Immobile e finanziamento**, choose which field to auto-derive, then fill in the other two.
3. Set the rate and term under **Condizioni del mutuo**. Add your net monthly income to unlock the affordability check.
4. Read the headline rata and cost breakdown, then expand the analysis sections for amortization, early repayment, and rent-vs-buy.
5. Hit **Copia link simulazione** to share the exact scenario, or **Reimposta valori** to start over.

## Run locally

It is a static site with no build step.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
# (or http://<your-mac-ip>:8000 from a phone on the same Wi-Fi)
```

Opening the file directly in a browser also works, but the service worker (offline support) only registers over http(s).

## Verify

The dependency-free check covers the mortgage schedule invariants, static assets, manifest parsing, and the CSP hash:

```bash
node verify.mjs
```

GitHub Actions runs the same command on pushes and pull requests.

## Deploy

Push to `main`. GitHub Actions (`.github/workflows/pages.yml`) publishes the repository root as-is to GitHub Pages, no build step.

GitHub Pages cannot set custom response headers, so security headers that used to live in `_headers` (Netlify-only) are now applied as far as a header-less static host allows: a `<meta http-equiv="Content-Security-Policy">` and `<meta name="referrer">` in `index.html`, plus an inline clickjacking-defence script (see the comment above it in `index.html` for exactly why and its known gap). The following headers have **no meta/JS equivalent** and are simply not sent: `X-Frame-Options`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `Permissions-Policy`, `X-Content-Type-Options`, and the `Content-Type: application/manifest+json` override for `manifest.webmanifest`. The CSP's `frame-ancestors` directive is also dropped: the CSP spec requires browsers to ignore it when delivered via `<meta>`.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | The calculator UI, styles, and logic |
| `sw.js` | Network-first service worker with offline fallback |
| `manifest.webmanifest` | PWA manifest (standalone display, icons) |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |
| `robots.txt` | Search-crawler policy |
| `verify.mjs`, `.github/workflows/verify.yml` | Dependency-free checks and CI |
| `.github/workflows/pages.yml` | GitHub Pages deployment |
| `SECURITY.md` | Private vulnerability-reporting policy |
| `LICENSE` | MIT license |

## Privacy

No analytics, cookies, third-party requests, or backend. Every calculation runs in your browser. Calculator inputs are persisted in `localStorage` on your device; **Reimposta valori** clears them. Shared scenarios are encoded in the URL hash, which browsers do not send to the server. Net monthly income is deliberately excluded from share links. The service worker caches only static app assets for offline use.

## Security

Please report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). A `<meta>` Content-Security-Policy restricts scripts, an inline script blocks framing, and `<meta name="referrer" content="no-referrer">` suppresses the Referrer header. GitHub Pages does not let us send `X-Frame-Options`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `Permissions-Policy`, or `X-Content-Type-Options`; see the Deploy section for details.

## License

MIT — see [LICENSE](LICENSE).

## Disclaimer

Estimates for personal use, not financial advice. The rent-vs-buy and early-repayment sections are assumption-driven models: the numbers are only as good as the assumptions you feed them. Always confirm figures with your bank before making a decision.
