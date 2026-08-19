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

## What's here

- `fractality.config.js` / `fractality.theme.js` — bare-minimum config, mandelbrot theme, no components
- `docs/01-index.md` — root doc page
- `docs/getting-started.md` — a second, nested doc page; its nav link is what triggers the crash

See https://github.com/sitepark/fractality/issues (linked issue TBD) for the trace and code pointers.
