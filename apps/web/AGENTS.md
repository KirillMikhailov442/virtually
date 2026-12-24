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
- i18next + react-i18next in `src/shared/i18n` (typed dot-path keys, `TFunction` from `useTranslations`; locale state in a Jotai atom)
- SCSS modules for composition styles, imported as `import s from "./x.module.scss"`
- Breakpoints from the mixins in `src/app/styles/_breakpoints.scss` — no raw px
  in `@media` (global `fsd-slice` skill, `rules/breakpoints.md`)
- Code-based TanStack Router routes in `src/app/routing/` (`createRoute`, paths
  from `RoutePath` in `@shared/config`; no router vite plugin, no
  `routeTree.gen.ts`)
- Conventional Commits for Git

## No Comments in Code

Never write comments in code — no `//`, `/* */`, or JSDoc, in any language.
Code must explain itself: expressive names, small functions, clear structure.
If something is hard to name or too tricky to leave uncommented, that is a
refactoring signal, not a comment. This applies to TypeScript, SCSS, configs,
and scripts.

## Lint and Formatting

- Follow the global `lint-config` skill for ESLint and Prettier setup: custom
  FSD checks live in `packages/eslint-config`, `.prettierrc` is per-app with
  `printWidth: 120`. Run `pnpm lint` and `format:check` alongside typecheck.

## Feature-Sliced Design

The project follows FSD with layer aliases (never a generic `@`):

`@app/*`, `@pages/*`, `@widgets/*`, `@features/*`, `@entities/*`, `@shared/*`

Follow the global `fsd-slice` skill for slice structure, barrels, components,
icons, translated lists, and function declarations. Follow the global `i18n`
skill for the `shared/i18n` slice and the `jotai-state` skill for atoms.

### Route guards

- Guards live only in the app layer: `src/app/routing/guards/`.
- One file per guard with a `.guard.ts` suffix; function names end with
  `Guard`: `requireAuthGuard`, `requireGuestGuard`.

### API functions

- Every API request function is named with the `Fetch` suffix: `loginFetch`,
  `callsFetch`, `createCallFetch`.

### Query and mutation keys

- Keys are TypeScript enums with `PascalCase` names and `PascalCase` members
  (`UserQueryKeys`, `AuthMutationKeys.Login`); values are `domain:action` strings.
- Queries and mutations use separate enums.
- Parametrized keys are builder objects deriving tuples from the enum value
  (`callListKeys.byLocale(locale)`), never inline arrays.
- Invalidation and `mutationKey` reference the same enum constants.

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
3. FSD rules and skill conventions are followed.
4. UI changes are verified in the browser (see above).
