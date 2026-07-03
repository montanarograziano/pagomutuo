# PagoMutuo

Personal Italian mortgage calculator (ammortamento alla francese, tasso fisso). A single self-contained `index.html`: no build step, no dependencies, hand-rolled SVG charts.

**Live:** https://pagomutuo.netlify.app/ (unlisted: `noindex` meta, `robots.txt` and `X-Robots-Tag` keep it out of search engines, but anyone with the URL can open it).

## Features

- Mortgage calculator with one auto-derived field (finanziato / LTV / costo), rata, TAE, totals
- Affordability check (rata vs reddito netto, 30/35% bank thresholds)
- Piano di ammortamento: stacked-area chart (quota capitale/interessi) with month/quarter/semester/year granularity, hover inspection, and per-period table with totals
- Estinzione anticipata parziale: recurring and one-off extra payments, new duration and interest saved, residual-debt comparison chart
- Affitto vs Acquisto: net-worth-at-horizon model with editable assumptions (decoupled from the main calculator), expense breakdown of where every euro goes
- Light/dark themes, inputs persisted per device, shareable scenario links (URL hash), collapsible analysis sections
- PWA: web manifest + service worker, installable on the iOS home screen and works offline

Accessory purchase costs and TAEG are deliberately **not** implemented; the page links to [CasaNinja](https://casaninja.it/calcolatore) for those.

## Development

Everything lives in `index.html`. To preview locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000 (or http://<mac-ip>:8000 from a phone on the same WiFi)
```

Opening the file directly also works, but the service worker only registers over http(s).

## Deploy

Push to `main`: Netlify auto-deploys the repo root (see `netlify.toml`) in about 30 seconds.

Caveat: because of the service worker (network-first with cache fallback), the first load after a deploy can serve the previous version once; a refresh picks up the new one.

## Files

| File | Purpose |
|---|---|
| `index.html` | The entire app (markup, styles, logic) |
| `sw.js` | Service worker, network-first, cache `pagomutuo-v1` |
| `manifest.webmanifest` | PWA manifest (standalone display, icons) |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |
| `robots.txt`, `_headers` | Keep the site out of search engines |
| `netlify.toml` | Publish root, no build command |

## Disclaimer

Estimates for personal use, not financial advice. The rent-vs-buy and early-repayment simulations are assumption-driven models; the numbers are only as good as the assumptions.
