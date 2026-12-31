# PLAN.md — Pinguchess v1 (Steps 3–7)

Small, verified phases. Run every exit check in Windows PowerShell 5.1, one command at a time:
`npx tsc -b` · `npx vitest run` (available from Step 4) · `npm run build`

> Type-check with `npx tsc -b`: root `tsconfig.json` uses `files: []` + project references
> (`tsconfig.app.json`, `tsconfig.node.json`, both `strict: true` + `noEmit: true`).
> Plain `npx tsc --noEmit` checks nothing in this repo.

## Step 3 — Rules, plan, license ✅ (done 2026-12-31)
- AGENTS.md: folder boundaries + one-way import direction (`workers` behind `services`, `i18n` only for `features`, `core` = no React/DOM/network), `dir="ltr"` + `.ltr-isolate`, PowerShell rules kept.
- `strict: true` added to `tsconfig.app.json` / `tsconfig.node.json`.
- LICENSE verified: verbatim GNU GPLv3 (compatible with Stockfish / Chessground GPL-3.0).
- THIRD_PARTY_NOTICES.md verified: Stockfish GPL-3.0, Chessground GPL-3.0, chess.js BSD-2-Clause, Lichess openings CC0-1.0; exact engine/dataset versions to be recorded in Step 6.
- `.claude/` gitignored (local NTFS junctions into committed `.agents/skills/`).
- Exit: `npx tsc -b` ✅, `npm run build` ✅ (Vitest not installed yet).

## Step 4 — Scaffold + stack
- 4.1 Install: @lichess-org/chessground (replaces deprecated `chessground`), chess.js, zustand, i18next, react-i18next, recharts, lucide-react, react-router (v8, `HashRouter` from `react-router`), zod, lz-string, tailwindcss, @tailwindcss/vite, vitest, jsdom, @testing-library/react, @testing-library/jest-dom, @types/lz-string.
- 4.2 Folder skeleton: `core/ workers/ services/ store/ features/ i18n/locales/{ar,en}/ tests/`.
- 4.3 Tailwind wired for the installed major version; logical properties only.
- 4.4 i18n AR (RTL) / EN (LTR) toggle (`<html lang dir>`), HashRouter shell, replace template UI.
- Exit: `tsc -b` + `vitest run` (smoke test) + `build` all pass.

## Step 5 — Core, engine, services, tests
- 5.1 `core/`: chess.js wrappers, FEN/PGN helpers, eval types, Zod schemas — pure TS (no React/DOM/network).
- 5.2 `workers/stockfish.worker.ts`: check `self.crossOriginIsolated` → multi-thread, else automatic single-thread WASM fallback.
- 5.3 `services/`: engine client (owns the Worker), Chess.com / Lichess / BYOK clients; ALL external responses validated with Zod. BYOK keys: sessionStorage-first, direct provider calls, never logged.
- 5.4 `store/`: Zustand slices + granular selectors (engine stats must not re-render unrelated UI).
- 5.5 ESLint boundary rules (`no-restricted-imports`) enforcing the AGENTS.md import table.
- 5.6 Vitest: core move/PGN tests, Zod schema tests, store tests.
- Exit: `lint` + `tsc -b` + `vitest run` + `build` pass.

## Step 6 — Assets + security headers
- 6.1 `public/stockfish/` WASM + `public/openings/` dataset; record exact versions/commits + source URLs in THIRD_PARTY_NOTICES.md.
- 6.2 `public/_headers` (Cloudflare Pages): `Cross-Origin-Opener-Policy: same-origin` + `Cross-Origin-Embedder-Policy: require-corp`; mirror in Vite dev server headers.
- 6.3 CSP: allow `'wasm-unsafe-eval'` (NOT `'unsafe-eval'`) for Stockfish WASM; start with `Content-Security-Policy-Report-Only` if needed, then enforce.
- 6.4 Verify `crossOriginIsolated === true` with headers; verify single-thread fallback without them.
- Exit: `tsc -b` + `vitest run` + `build` pass; header/fallback check documented.

## Step 7 — Verify pipeline + CI + deploy
- 7.1 Unified `npm run verify` = lint + `tsc -b` + `vitest run` + build.
- 7.2 Husky: pre-commit (lint + `tsc -b`), pre-push (`verify`).
- 7.3 GitHub Actions CI running `verify` on push/PR.
- 7.4 Cloudflare Pages deploy (`dist/`, `_headers` applied); smoke-check the deployed URL.
- Exit: `verify` green locally + CI green + deployed site loads with COOP/COEP.
