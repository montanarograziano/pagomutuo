---
name: verify
description: How to run and drive pagomutuo locally to verify changes end-to-end.
---

# Verifying pagomutuo

Single static page (`index.html`, all logic inline). No build step or runtime dependencies.

Run the dependency-free automated check first:

```bash
node verify.mjs
```

## Launch

```bash
python3 -m http.server 8642 --bind 127.0.0.1   # from the repo root, background it
```

Open `http://127.0.0.1:8642/index.html` with the Playwright MCP browser.

## Gotchas

- State persists in `localStorage` (`pagomutuo.state.v1`) and is restored on load.
  Start clean with `localStorage.clear(); location.reload()` or garbage from a
  previous run will leak into your checks.
- Use `browser_fill_form` (Playwright `fill`) for number inputs. `browser_type`
  appends to the existing value and produces garbage like `350000300000`.
- The derive radios (`input[name=derive]`, `input[name=gran]`) are covered by
  their styled labels: click `.segmented label:has(input[value="..."])`, not the
  input itself.
- The derived field of the cost/LTV/loan/anticipo group is `disabled` with class
  `derived` — check both when verifying mode switches.

## Flows worth driving

- Edit cost/LTV/loan/anticipo in each of the three derive modes; check the
  other fields, `#err`, and the Risultato card (`#r_payment`, `#r_down`).
- Reload the page after edits to confirm the localStorage roundtrip.
- "Copia link simulazione" → open the copied hash URL in a fresh page.
