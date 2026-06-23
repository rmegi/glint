# Glint Agent Instructions

## Purpose

Glint is a React + TypeScript + Tailwind component library. Agents should use the existing theme system and UI primitives before creating custom styles.

## Always read

Before generating or editing UI, read:

- `/registry/index.json`
- `/registry/tokens.json`
- `/src/index.css`
- `/src/hooks/useTheme.ts`
- `/src/components/ui/*`

## Theme modes

Glint supports these themes:

- `glass-light`
- `glass-dark`
- `shifters`

The active theme is stored on `document.documentElement.dataset.theme`.

## Theme source of truth

Use the registry tokens first, then verify against the CSS variables defined in `/src/index.css`.

Do not invent new theme colors or spacing values when an existing token fits.

## Core tokens

Use these semantic tokens first:

- `--background`
- `--surface`
- `--surface-alt`
- `--foreground`
- `--muted`
- `--muted-foreground`
- `--accent`
- `--accent-foreground`
- `--border`
- `--ring`
- `--panel`
- `--panel-strong`
- `--divider`
- `--card`
- `--overlay`

## Typography

- `--font-body` is the default reading font.
- `--font-display` is for headings and large labels.
- `--font-mono` is for machine text, IDs, chrome, and theme-labeled data.

## Component workflow

1. Prefer existing UI components under `/src/components/ui`.
2. Compose existing components before creating new ones.
3. Use the theme classes from `/src/index.css` for surfaces, buttons, inputs, and labels.
4. Avoid hardcoded hex values unless the component already depends on them.
5. Keep motion restrained and functional.

## Styling rules

- Use semantic tokens and theme utility classes first.
- Keep radii within the existing component language.
- Do not add decorative gradients unless they already exist in the theme.
- Use `theme-mono` for machine text and chrome.
- Use `theme-display` for display headings.
- Avoid making a screen depend on colors that are not part of the theme system.

## Shifters theme

When the active theme is `shifters`, use these values from `/src/index.css` as the base:

- Background: `#020c1b`
- Surface: `#0a1a2f`
- Accent: `#ff4d0a`
- Text primary: `#f5f7fa`
- Text secondary: `#a8b3c7`
- Border: `#1f2a3a`

## Output requirements

When you create or edit UI, summarize:

- which theme mode(s) the change supports
- which tokens were used
- whether any new component or style was added
- why a new component or style was necessary

Keep this file small. `src/index.css` and `src/hooks/useTheme.ts` remain the source of truth.
