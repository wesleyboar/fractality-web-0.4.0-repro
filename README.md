# fractality-web@0.4.0 repro

Minimal setup showing a docs page crash after upgrading to `@fractality/fractality@1.7.0`.

## Run

```sh
npm install
npm start
```

Open http://localhost:3000/ — it 500s with:

```
TypeError: Expected "path" to be a non-empty array
```

See the [`pre-1.7.0-fractality-1.6.3`](https://github.com/wesleyboar/fractality-web-0.4.0-repro/tree/pre-1.7.0-fractality-1.6.3) branch for the same setup pinned to `@fractality/fractality@1.6.3` (the release before this one) — there, both pages return `200`.

## What's here

- `fractality.config.js` / `fractality.theme.js` — bare-minimum config, mandelbrot theme, no components
- `docs/01-index.md` — root doc page
- `docs/getting-started.md` — a second, nested doc page; its nav link is what triggers the crash

See https://github.com/sitepark/fractality/issues (linked issue TBD) for the trace and code pointers.
