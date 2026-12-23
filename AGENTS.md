# Using Bun

This project uses [Bun](https://bun.com/) as its package manager, test runner, linter, formatter, and type checker. Extension builds and dev servers still use [WXT](https://wxt.dev/) (which runs Vite internally).

## Common Commands

- `bun install` — Install dependencies (runs `wxt prepare` via `postinstall`)
- `bun run dev` / `bun run dev:firefox` — Start WXT dev server for Chrome / Firefox MV3
- `bun run build` / `bun run build:firefox` — Build production bundles under `.output/`
- `bun run zip` / `bun run zip:firefox` / `bun run zip:all` — Package extension archives
- `bun run test` — Run tests with `bun --conditions=browser test` (configured in `bunfig.toml` + `configs/test-preload.ts`)
- `bun run lint` — Run `bun lint --no-script` (configured in `bunfig.toml`)
- `bun run fmt` / `bun run fmt:check` — Format / verify formatting with `bun fmt --no-script`
- `bun run check` — Type check with `bun check --no-script`

## Pre-Commit Hook

A pre-commit hook is provided at `.githooks/pre-commit`. Enable it locally with:

```bash
git config core.hooksPath .githooks
```

## Review Checklist

- [ ] Run `bun install` after pulling remote changes.
- [ ] Run `bun run fmt:check`, `bun run lint`, `bun run check`, and `bun run test` before completing changes.
- [ ] Run `bun run build` (and `bun run build:firefox` if extension code changed).
