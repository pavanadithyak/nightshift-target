# nightshift-target

A small TypeScript utility library that serves as a sandbox repository for
automated code-quality analysis and maintenance by Night Shift.

The code is intentionally simple. Some modules include small, realistic code
smells (weak randomness, unused variables, repeated logic, nested conditionals)
so that analyzers and maintenance agents have something to find and improve.

## Modules

- `src/auth.ts` – demo session token and session ID helpers.
- `src/logger.ts` – simple console logger.
- `src/metrics.ts` – metric formatting helpers.
- `src/parser.ts` – basic string and key-value parser.

## Scripts

```bash
npm install
npm test        # run unit tests with Vitest
npm run build   # compile TypeScript to dist/
```

## License

MIT
