# AGENTS.md — Pinguchess (v1, 100% Free Browser-First Chess AI Coach)

## Stack
- Vite + React + TypeScript (`strict: true`)
- Tailwind CSS (configured cleanly for the installed major version)
- `@lichess-org/chessground` + `chess.js`
- Stockfish WASM running inside a Web Worker
- Zustand (state), `i18next` + `react-i18next` (AR RTL / EN LTR), Recharts, Lucide React, `react-router` (`HashRouter`), Zod, `lz-string`, Vitest

## Architecture Rules (Strict)
1. `src/core/` MUST be pure TypeScript — ZERO imports from React, DOM APIs, browser UI libraries, or network APIs (`fetch`, `XMLHttpRequest`, `WebSocket`).
2. `src/workers/` handles heavy computation (`stockfish.worker.ts`) off the main thread, checking `self.crossOriginIsolated` and falling back automatically to single-thread WASM.
3. Static assets (`public/stockfish/`, `public/openings/`) MUST stay in `public/` — NEVER import or bundle them inside `src/`.
4. Scope is STRICTLY **v1**. Do NOT create v2/v3 files yet (no `duckdb`, `suspicionScore`, `fairplay`, `repertoireDiff`, `spacedRepetition`, `webllm`).
5. Inspect existing files before editing. Only modify files directly required by the current task, and do not rename existing public exports unless explicitly requested.
6. Keep every file concise and clean; never hardcode user-facing UI strings outside `src/i18n/locales/{ar,en}/`.

## Folder Boundaries & Import Direction
| Folder | Role | May import from `src/` |
|---|---|---|
| `core/` | Pure domain logic: chess helpers, eval types, Zod schemas | Nothing (pure libs only: `chess.js`, `zod`, `lz-string`) |
| `workers/` | `stockfish.worker.ts` only — heavy compute off the main thread | `core` |
| `services/` | Chess.com / Lichess / BYOK clients + the engine client that owns the Worker | `core` |
| `store/` | Zustand slices + granular selectors | `core`, `services` |
| `features/` | React UI (routes, components) | `core`, `services`, `store`, `i18n` |
| `i18n/` | i18next setup + `locales/{ar,en}` — ALL user-facing strings | Nothing (i18n libs only) |
| `tests/` | Vitest tests | Any folder (nothing imports `tests/`) |

- Dependencies point one way only: `features → {store, services, i18n, core}`, `store → {services, core}`, `services → core`, `workers → core`. Nothing imports `features/` or `tests/`.
- `workers/` sits behind `services/`: only the engine client in `services/` may spawn the worker (`new Worker(new URL(...))`); `features/` and `store/` NEVER import `workers/` directly.
- `core/` has ZERO React, DOM, browser UI, or network imports — it must run identically in a worker, Node, or the browser.
- `i18n/` is consumed only by `features/` (via `useTranslation`); `core/`, `workers/`, `services/`, and `store/` return error codes/keys, never translated strings.
- Enforce these edges with ESLint `no-restricted-imports` boundary rules (Step 5 in `PLAN.md`).

## RTL / LTR & Chessground Rules
- Use Tailwind logical properties ONLY (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) — avoid `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`.
- Wrap `ChessgroundBoard`, SAN move tokens (`Nf3`, `O-O-O`, `Rxe6+`), `EvalBar`, numeric evals (`+1.4`, `M3`), `AdvantageGraph`, and `%clk` clocks with `dir="ltr"` AND `.ltr-isolate` (`direction: ltr; unicode-bidi: isolate; font-variant-numeric: tabular-nums;`).
- Instantiate Chessground ONCE using `useRef` + `useEffect`; update position, arrows, and shapes ONLY via `api.set(...)`. Never remount on re-render.
- Subscribe `EvalBar` and engine stats to granular Zustand selectors so rapid Stockfish updates do not re-render unrelated components.

## Licensing, Security & Privacy
- Keep `LICENSE` (verbatim GNU GPLv3) and `THIRD_PARTY_NOTICES.md` accurate whenever dependencies or assets are added.
- Validate external API responses (Chess.com, Lichess, BYOK) with Zod schemas.
- BYOK API keys stay strictly in the browser (`sessionStorage` by default, or `localStorage` only on explicit user opt-in) and call provider APIs directly with no proxy server. Never log or commit API keys.
- Never render untrusted strings or LLM outputs via `dangerouslySetInnerHTML`.

## Mandatory Verification Before Finishing ANY Task
Run all three commands and fix every error WITHOUT weakening TypeScript strictness, adding `@ts-ignore` / `any`, or deleting/skipping tests:
1. `npx tsc -b` (root `tsconfig.json` uses `files: []` + project references, both with `noEmit: true` — plain `npx tsc --noEmit` checks nothing here)
2. `npx vitest run`
3. `npm run build`
At the end of every task, list all created/modified files and report the exact pass/fail result of each verification command.

## Shell & File Reading Rules
- OS is Windows; default shell is Windows PowerShell (NOT cmd.exe). Never use `dir /b`, `type ... 2>nul`, or `&&` (in PowerShell 5.1).
- Always use file-reading tools (`read_files`) to inspect files instead of shell commands (`type`, `cat`, `Get-Content`).
- Run shell commands sequentially (one at a time), never in parallel.
- For commands that may exceed 25 seconds (e.g., `npm install`, full builds/tests), ask the user to run them in their own terminal instead.