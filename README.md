# Glint

Premium React component catalog with a warm, Apple-inspired translucent glass aesthetic.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![React](https://img.shields.io/badge/React-19-61dafb.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4.svg)](https://tailwindcss.com/)

## Highlights

- One-page block catalog with sticky sidebar navigation
- Search by block name, description, and tags
- Live block previews in the feed
- Modal viewer with `Flip to code`
- Dark/light theme toggle
- Scroll-based active nav sync with `IntersectionObserver`
- Standalone snippet validation for every block

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- ESLint

## Quick Start

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173` by default.

## Scripts

```bash
npm run dev            # start dev server
npm run lint           # lint project
npm run verify:blocks  # validate all block snippets
npm run build          # verify snippets + typecheck + build
npm run preview        # preview production build
```

## Project Structure

```text
src/
  App.tsx
  data/
    blocks.tsx                    # source of truth for catalog items
  components/
    blocks/
      BlockCard.tsx               # inline preview card
      BlockViewer.tsx             # modal + flip to code
      previews/
        *.tsx                     # one file per preview component
        index.ts                  # barrel exports
```

## How Preview + Code Works

Each block in `src/data/blocks.tsx` defines:

- `Preview`: React component reference used for live rendering
- `code`: standalone snippet string shown in the flip viewer

`BlockCard` renders the preview inline and opens `BlockViewer`.  
`BlockViewer` toggles between `<block.Preview />` and `block.code`.

## Design Direction

- Warm frosted glass surfaces
- Subtle blur, depth, and borders
- Refined spacing and calm motion
- No flashy neon or heavy glass effects

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT - see [LICENSE](./LICENSE).
