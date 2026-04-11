# Contributing

Thanks for contributing to Glint.

## Prerequisites

- Node.js 20+
- npm 10+

## Setup

```bash
npm install
npm run dev
```

## Development Rules

- Use React + TypeScript.
- Keep components as arrow function components.
- Keep styles in Tailwind utilities (no separate CSS for blocks).
- Follow the existing warm glass design language.
- Keep preview components split by file under `src/components/blocks/previews/`.

## Adding a New Block

1. Create a preview component file in `src/components/blocks/previews/`.
2. Export it from `src/components/blocks/previews/index.ts`.
3. Add block metadata in `src/data/blocks.tsx`:
   - `id`, `title`, `description`, `category`, `tags`
   - `Preview`
   - standalone `code` snippet with dark mode classes
4. Verify:

```bash
npm run lint
npm run build
```

## Pull Requests

- Keep PRs focused and small where possible.
- Include screenshots or screen recordings for UI changes.
- Ensure lint/build checks pass before requesting review.
