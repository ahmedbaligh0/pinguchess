# Third-Party Notices

Pinguchess is licensed under the GNU General Public License v3.0 (see `LICENSE`).
It relies on (or will incorporate during v1 setup) the following third-party open-source components and datasets:

- **Stockfish** — Chess engine (compiled to WebAssembly, shipped in `public/stockfish/`)
  - Upstream: https://github.com/official-stockfish/Stockfish
  - License: GPL-3.0
  - Note: Record the exact WASM build/package version and corresponding source reference when added in Step 6.
- **Chessground** — Interactive chessboard UI component by Lichess
  - Upstream: https://github.com/lichess-org/chessground
  - License: GPL-3.0
- **chess.js** — Move generation, PGN/FEN parsing, and rule validation
  - Upstream: https://github.com/jhlywa/chess.js
  - License: BSD-2-Clause
- **Lichess Open Chess Openings** — ECO codes and opening names dataset (`public/openings/`)
  - Upstream: https://github.com/lichess-org/chess-openings
  - License: CC0-1.0 (Public Domain Dedication)
  - Note: Record the exact dataset commit/version when added in Step 6.

Additional runtime and dev dependencies (React, Vite, Tailwind CSS, Zustand, i18next, Recharts, Lucide React, React Router, Zod, lz-string, Vitest) remain governed by their respective licenses listed in `node_modules/` and `package-lock.json`.