# fractality-web@0.4.0 repro

Minimal setup showing a docs page crash after upgrading to `@fractality/fractality@1.7.0`.

This branch pins the same setup to `@fractality/fractality@1.6.3` (the release before 1.7.0) as a working baseline for comparison — `main` has the crashing 1.7.0 version.

## Run

```sh
npm install
npm start
```

Open http://localhost:3000/ and http://localhost:3000/docs/getting-started — both return 200 on this branch.

## What's here

- `fractality.config.js` / `fractality.theme.js` — bare-minimum config, mandelbrot theme, no components
- `docs/01-index.md` — root doc page
- `docs/getting-started.md` — a second, nested doc page; its nav link is what triggers the crash

See https://github.com/sitepark/fractality/issues (linked issue TBD) for the trace and code pointers.
