# Third-Party Notices

Pinguchess is licensed under the GNU General Public License v3.0 (see `LICENSE`).
It relies on (or will incorporate during v1 setup) the following third-party open-source components and datasets:

- **Stockfish** — Chess engine (compiled to WebAssembly, shipped in `public/stockfish/`)
  - Upstream: https://github.com/official-stockfish/Stockfish
  - License: GPL-3.0
  - Note: Record the exact WASM build/package version and corresponding source reference when added in Step 6.
- **@lichess-org/chessground** — Interactive chessboard UI component by Lichess (v10.5.0)
  - Upstream: https://github.com/lichess-org/chessground
  - License: GPL-3.0-or-later
  - Note: Maintained successor of the deprecated `chessground` npm package; swapped in Step 4 (2026-12-31).
- **chess.js** — Move generation, PGN/FEN parsing, and rule validation (v1.4.0)
  - Upstream: https://github.com/jhlywa/chess.js
  - License: BSD-2-Clause
- **Lichess Open Chess Openings** — ECO codes and opening names dataset (`public/openings/`)
  - Upstream: https://github.com/lichess-org/chess-openings
  - License: CC0-1.0 (Public Domain Dedication)
  - Note: Record the exact dataset commit/version when added in Step 6.

## Installed dependencies

Versions and licenses below were read from each package's `node_modules/<pkg>/package.json` on 2026-12-31 (Step 4):

| Package | Version | License |
| --- | --- | --- |
| react | 19.3.1 | MIT |
| react-dom | 19.3.1 | MIT |
| @lichess-org/chessground | 10.5.0 | GPL-3.0-or-later |
| chess.js | 1.4.0 | BSD-2-Clause |
| zustand | 5.1.1 | MIT |
| i18next | 27.2.17 | MIT |
| react-i18next | 18.0.5 | MIT |
| recharts | 3.11.3 | MIT |
| lucide-react | 1.98.0 | ISC |
| react-router | 8.5.5 | MIT |
| zod | 4.6.7 | MIT |
| lz-string | 1.5.0 | MIT |
| tailwindcss | 4.3.5 | MIT |
| @tailwindcss/vite | 4.3.5 | MIT |
| vite | 8.4.6 | MIT |
| vitest | 5.1.2 | MIT |
| jsdom | 31.3.0 | MIT |
| @testing-library/react | 16.3.3 | MIT |
| @testing-library/jest-dom | 8.0.0 | MIT |
| @types/lz-string | 1.3.34 | MIT |

Transitive dependencies and remaining build tooling (ESLint, TypeScript, etc.) remain governed by their respective licenses as recorded in `node_modules/` and `package-lock.json`.
