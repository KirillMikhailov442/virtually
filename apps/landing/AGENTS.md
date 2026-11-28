# AGENTS.md

## Project Overview

This directory contains the statically exported Virtually landing page.

### Stack

- TypeScript and React 19
- Next.js App Router with static export
- pnpm
- Chakra UI and SCSS modules
- Jotai for application state that needs a shared model
- Conventional Commits for Git

## Agent Communication

- Keep every response **as short as possible**.
- Answer **only what is relevant to the current task**.
- Do not add unnecessary explanations, summaries, greetings, or repeated information.
- Prefer concise bullet points over long prose.
- When reporting completed work, briefly state what was changed and mention only important caveats or validation results.
- Ask questions only when missing information blocks a correct implementation.

## General Development Rules

- Follow Feature-Sliced Design strictly.
- Prefer solutions that fit the existing project architecture.
- Clarify ambiguities before writing code when they prevent a correct implementation.
- Always update `index.ts` when adding a new public export.
- Use `index.ts` only as a public API barrel for re-exports. Put type/interface declarations, constants, components, models, and logic in dedicated named files; never define them in `index.ts`.
- Generate complete files. Never use placeholders such as `// ... rest of code`.
- Use Chakra UI components whenever an appropriate component exists.
- Never leave unfinished implementation stubs such as `TODO: implement later`.
- Follow ESLint and TypeScript checks.
- Always describe component props with a named `interface` in the component file. Do not use type aliases or inline object types for component props.
- Store other types and interfaces in a `types/` folder with an `index.ts` public API (for example, `pages/profile/types/`). Schema-inferred form types may stay in the schema file (for example, `LoginFormValues`). Remove `types/` when it has no remaining definitions. Use `interface` for object shapes; reserve `type` for unions, computed, inferred, and other types that cannot be expressed as an interface.
- Do not introduce unnecessary dependencies.
- Decompose code: prefer many small files over one growing file. Extract subcomponents, hooks, helpers and constants into their own files instead of keeping them inline.
- Do not spread magic numbers or magic values across the code. Extract them into named constants in a dedicated constants file (`<name>.const.ts` or a `const` file near the code that uses them).

## Feature-Sliced Design

The project uses the following layer hierarchy:

`shared → entities → features → widgets → pages → app`

Dependencies may only go from higher layers to lower layers.

- `shared` → no project-layer dependencies.
- `entities` → may import `shared`.
- `features` → may import `shared` and `entities`.
- `widgets` → may import `shared`, `entities`, and `features`.
- `pages` → may import everything except `app`.
- `app` → may import any project layer.

Lower layers must never import higher layers.

### Standard Slice Structure

For `entities`, `features`, `widgets`, and `pages`:

```text
<layer>/<slice>/
├── index.ts
├── ui/
├── model/
│   ├── <name>.const.ts
│   └── <name>.model.ts
├── types/
│   ├── <name>.types.ts
│   └── index.ts
├── api/
├── hooks/
└── lib/
```

- `index.ts` is the public API and is required.
- `ui/` contains UI components.
- `model/` contains state and constants.
- `types/` contains non-component types and interfaces; component props interfaces stay in their component files.
- `api/` contains API services.
- `hooks/` contains custom hooks; one hook per file.
- `lib/` contains utilities and helpers.

## App Structure

- Top-level `app/` contains thin Next.js route entries and localized root layouts.
- The FSD Pages layer lives in `src/views/` and uses the `@pages` alias to avoid Next.js treating it as the Pages Router.
- FSD `src/app/providers/` contains application providers. Keep each provider in a separate file.
- FSD `src/app/layouts/` contains reusable layouts, with UI in the layout slice and a public barrel.
- Global styles live in `src/app/styles/globals.scss`.

## Styling

- Use SCSS modules (`*.module.scss`) for component composition, with SCSS variables and mixins where needed.
- Use Chakra UI components and semantic tokens for reusable UI and theme colors.
- Keep the light and dark color schemes synchronized with the root class from `next-themes`.
- Do not use Tailwind classes.

## Imports

Use these aliases:

- `@shared/*`
- `@entities/*`
- `@features/*`
- `@widgets/*`
- `@pages/*`
- `@app/*`

Import depth is restricted:

- `shared` — one folder maximum.
  - Allowed: `@shared/config`
  - Forbidden: `@shared/config/hooks`
- `entities` — two folders maximum.
  - Allowed: `@entities/user/hooks`
  - Forbidden: `@entities/user/lib/avatar.ts`
- `features`, `widgets`, `pages`, and `app` — two folders maximum.

Never bypass these import-depth rules.

## State Management

Use Jotai with singleton model classes.

### Model Rules

- Constants go into `<name>.const.ts`.
- Model classes are singletons by default.
- Prefix the class with `_`.
- Export the ready-to-use singleton without the prefix.

Example:

```typescript
class _MainModel {
  // atoms and methods
}
export const MainModel = new _MainModel();
```

- Models contain the public atoms and the methods responsible for local state management.
- Hooks in `hooks/` connect components to models using `useAtom`.
- Export the model instance, constants, and public hooks through `index.ts`.
- Do not create atoms outside model classes.

## Routing

- Use the Next.js App Router. Route entries delegate to FSD public APIs.
- Render localized routes at build time and keep locale paths in `shared/i18n`. Store translations in JSON under `shared/i18n/messages`.
- Use native anchors or Next.js links as appropriate. Keep routes and public site URLs in shared configuration.

## Error Handling

- Never ignore errors.
- Every asynchronous operation must have appropriate error handling.
- Use `try/catch` or `.catch()` where applicable.
- Show user-facing errors through the UI layer when appropriate.
- Do not leave rejected promises unhandled.

## Forbidden

The following are strictly prohibited:

- `any`.
- Imports deeper than the allowed depth.
- Direct DOM manipulation; use refs and React abstractions.
- Hardcoded URLs or secrets.
- Ignoring error handling.
- Creating Jotai atoms outside model classes.
- Unimplemented placeholders such as `TODO: implement later`.
- Violating ESLint or TypeScript rules.
- Adding public exports without updating the corresponding `index.ts`.

## Git

Use Conventional Commits for commit messages.

Commit message format: `<type>: <message>`, where `<type>` matches the type of the current branch (`fix`, `feat`, `styles`, etc.).

Examples:

```text
feat: add project creation form
fix: handle project loading error
refactor: extract project service
test: add project service tests
```

## Task Completion Checklist

Before considering a task complete:

1. Verify the implementation follows FSD.
2. Verify import depth and layer dependencies.
3. Verify public exports in `index.ts`.
4. Verify error handling.
5. Run relevant TypeScript and ESLint checks when possible.
6. Respond with only a concise summary of the result.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
