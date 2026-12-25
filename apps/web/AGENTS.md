# AGENTS.md

## Project Overview

This directory contains the Virtually web app — the signed-in client (personal
account, calls dashboard).

### Stack

- TypeScript and React 19
- Vite with base `/app/`
- pnpm workspace
- Chakra UI v3 (`createSystem` in `src/shared/theme`)
- Jotai for shared UI state (default store; no `<Provider>` unless a vanilla store is required)
- i18next + react-i18next in `src/shared/i18n`
- SCSS modules for composition styles, imported as `import s from "./x.module.scss"`
- Breakpoints from the mixins in `src/app/styles/_breakpoints.scss`
- Code-based TanStack Router routes in `src/app/routing/` (`createRoute`, paths
  from `RoutePath` in `@shared/config`; no router vite plugin, no
  `routeTree.gen.ts`)
- Conventional Commits for Git

### Project conventions

- FSD layer aliases: `@app/*`, `@pages/*`, `@widgets/*`, `@features/*`,
  `@entities/*`, `@shared/*` — never a generic `@`.
- Prettier `printWidth: 120`, single quotes, per-app `.prettierrc`.
- Custom FSD ESLint checks live in `packages/eslint-config`.

## Mandatory Skills

Load and follow these skills before working in this app:

- `react-component-hygiene` — no `let` in components, stateful logic in hooks
- `react-fsd-slice` — FSD slice structure, layers, barrels, imports
- `react-no-ternaries` — no nested ternaries, extract conditional rendering
- `react-jotai-state` — shared UI state with Jotai atoms
- `react-tanstack-data` — queries, mutations, query keys, cache
- `react-tanstack-page` — routes, search params, page structure
- `react-i18n` — translations and locale state
- `react-theme` — theme tokens and color modes
- `react-modal` — modals and confirm dialogs
- `react-http-client` — HTTP client, errors, token refresh
- `react-lint-config` — ESLint/Prettier conventions
- `vercel-react-best-practices` — React performance rules
- `antislop` — UI copy, accessibility, layout, visual quality

## No Comments in Code

Never write comments in code — no `//`, `/* */`, or JSDoc, in any language.
Code must explain itself: expressive names, small functions, clear structure.
If something is hard to name or too tricky to leave uncommented, that is a
refactoring signal, not a comment. This applies to TypeScript, SCSS, configs,
and scripts.

### Route guards

- Guards live only in the app layer: `src/app/routing/guards/`.
- One file per guard with a `.guard.ts` suffix; function names end with
  `Guard`: `requireAuthGuard`, `requireGuestGuard`.

## Verifying Work in the Browser

When you (the agent) want to visually check the running app, open it through
the MCP Playwright tools — not the in-app browser. The in-app browser session
is not guaranteed to be active outside the real browser; Playwright drives a
dedicated browser process and always works.

- Dev server: `pnpm --filter @virtually/web dev` → `http://localhost:5173/app/`
- Open `http://localhost:5173/app/` via Playwright, wait for content, then
  check console errors and take screenshots for the user.
- Always verify both themes (dark/light) and both locales (ru/en) when the
  change touches UI text or tokens.

## Task Completion Checklist

Before considering a task complete:

1. `pnpm --filter @virtually/web typecheck` passes.
2. `pnpm --filter @virtually/web build` passes.
3. `pnpm --filter @virtually/web lint` and `format:check` pass.
4. FSD rules and skill conventions are followed.
5. UI changes are verified in the browser (see above).
