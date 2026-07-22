<div align="center">

<img src="icon-512.png" width="96" height="96" alt="PagoMutuo logo">

# PagoMutuo

**A fast, private, single-file Italian mortgage calculator.**

Ammortamento alla francese, tasso fisso. No build step, no dependencies, no tracking. Just one `index.html`.

[![Live demo](https://img.shields.io/badge/demo-pagomutuo.netlify.app-3a7d5e?style=flat-square)](https://pagomutuo.netlify.app/)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-3a7d5e?style=flat-square)
![Single file](https://img.shields.io/badge/build-none-3a7d5e?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-installable%20%2B%20offline-3a7d5e?style=flat-square)
![Privacy](https://img.shields.io/badge/data-stays%20in%20your%20browser-3a7d5e?style=flat-square)

</div>

---

## What it is

PagoMutuo answers the questions you actually ask before signing a mortgage: *what is the monthly payment, how much interest will I really pay, can I afford it, is it smarter to buy or keep renting, and what happens if I pay some of it back early?*

It is a **single self-contained HTML page**. Open it and it works. Everything (markup, styles, logic, hand-rolled SVG charts) lives in one file, with zero libraries and zero network calls. Your numbers never leave the browser: they are kept only in `localStorage` and, if you choose to share a scenario, in the URL hash.

> **Live:** https://pagomutuo.netlify.app/
> The site is intentionally unlisted (`noindex` meta, `robots.txt` and an `X-Robots-Tag` header keep it out of search engines), but anyone with the link can open it.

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
- Break-even point and a breakdown of where every euro goes over the horizon

**Quality of life**
- Light / dark / auto themes
- Inputs persisted per device
- Shareable scenario links (encoded in the URL hash)
- Collapsible analysis sections
- Installable PWA that works offline

Accessory purchase costs (notary, taxes, agency) and the full TAEG are deliberately **out of scope**. For those, the page links to [CasaNinja](https://casaninja.it/calcolatore).

## How to use it

1. Open the [live demo](https://pagomutuo.netlify.app/) (or run it locally, see below).
2. In **Immobile e finanziamento**, choose which field to auto-derive, then fill in the other two.
3. Set the rate and term under **Condizioni del mutuo**. Add your net monthly income to unlock the affordability check.
4. Read the headline rata and cost breakdown, then expand the analysis sections for amortization, early repayment, and rent-vs-buy.
5. Hit **Copia link simulazione** to share the exact scenario, or **Reimposta valori** to start over.

## Run locally

Everything is in `index.html`.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
# (or http://<your-mac-ip>:8000 from a phone on the same Wi-Fi)
```

Opening the file directly in a browser also works, but the service worker (offline support) only registers over http(s).

## Deploy

Push to `main`. Netlify auto-deploys the repo root as-is (see `netlify.toml`), no build command, in about 30 seconds.

> **Note:** because the service worker is network-first with cache fallback, the first load right after a deploy can serve the previous version once. A refresh picks up the new one.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | The entire app: markup, styles, and logic |
| `sw.js` | Service worker (network-first, cache `pagomutuo-v1`) |
| `manifest.webmanifest` | PWA manifest (standalone display, icons) |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |
| `robots.txt`, `_headers` | Keep the site out of search engines |
| `netlify.toml` | Publish root, no build step |

## Privacy

No analytics, no cookies, no third-party requests, no backend. Every calculation runs in your browser. The only stored data is your last inputs (in `localStorage`, on your device) and whatever you deliberately encode into a share link.

## Disclaimer

Estimates for personal use, not financial advice. The rent-vs-buy and early-repayment sections are assumption-driven models: the numbers are only as good as the assumptions you feed them. Always confirm figures with your bank before making a decision.
