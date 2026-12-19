# AGENTS.md

Project: source-first Svelte 5 component registry (shadcn-style, original
design). Read this file before each task. Follow the full spec in
`Docs/svelte-source-first-ui-library-workflow.md`.

## Core rules

1. Read before writing. Inspect the workspace before any change.
2. Do not overwrite existing work. Preserve unrelated files.
3. Work in small verified phases. Run real checks and report real output.
4. Never invent APIs. Verify UI SDK against official docs and installed
   `.d.ts` files in the pinned version.
5. Keep the product source-first: `registry/` is the single source of truth.
   Do not create a central runtime component package.
6. Do not duplicate component source in docs. Reference the registry source.
7. Keep Svelte 5 idiomatic: runes, snippets, current event props
   (`onclick`, `onkeydown`), strict TypeScript.
8. Keep components accessible and SSR-safe. No browser globals at module
   scope or during SSR.
9. No unnecessary dependencies. Explain every runtime dependency.
10. Keep placeholders centralized (`@YOUR_SCOPE/cli`, `https://YOUR_DOMAIN`,
    `your-ui`). Do not invent real names or a logo.
11. Record non-obvious decisions in `docs/architecture/decisions/`.
12. No premature abstraction.

## Architecture docs

- `docs/architecture/overview.md` — workspace, installed versions,
  compatibility findings, structure.
- `docs/architecture/ui-sdk-integration.md` — verified UI SDK APIs and rules.
- `docs/architecture/component-conventions.md` — component layout, API,
  variants, styling, accessibility, and tests.
- `docs/architecture/styling-and-tokens.md` — design direction, tokens, RTL,
  interaction states.
- `docs/architecture/registry-format.md` — registry manifest, `components.json`,
  CLI behavior, and static build output.
- `docs/components/` — design notes for Tier 2 components (Dialog, Popover,
  Tabs, Dropdown Menu, Select).
- `docs/development/setup.md`, `docs/development/testing.md`.
- `docs/architecture/decisions/` — decision log (0001 Phase 0, 0002 Phase 1,
  0003 Phase 2, 0004 Phase 3, 0005 Phase 4, 0006 Storybook workbench, 0007
  Phase 5 UI SDK components, 0008 Phase 5 Tooltip/Accordion/Combobox, 0009
  remaining Tier 1 primitives).

## SvelteKit 3 rules (verified)

- The docs app uses SvelteKit 3. There is no `svelte.config.js`; configure
  SvelteKit in `apps/docs/vite.config.ts`.
- `$lib` is removed. Use `#lib`. Import files with an extension, for example
  `#lib/placeholders.ts`. `svelte-check` fails without the extension.
- `apps/docs/tsconfig.json` extends `$app/tsconfig`.
- Tailwind CSS 4 entry is `apps/docs/src/app.css`. No `tailwind.config.js`.
- UI SDK components need `ssr: { noExternal: ['@ui-sdk/svelte'] }` in
  `apps/docs/vite.config.ts`. Without it, SSR fails with
  `Unknown file extension ".svelte"` because the package ships `.svelte`
  files in `dist`.
- Internal links use `resolve()` from `$app/paths`. ESLint rejects raw internal
  `href` values such as `href="/themes"`.

## Styling rules (Phase 2)

- Canonical styles live in `registry/styles/`: `tokens.css`, `themes.css`,
  `globals.css`. The docs app imports them in `src/app.css`.
- `apps/docs/src/app.css` and `apps/storybook/src/app.css` import
  `@ui-sdk/core/layer.css` first, before Tailwind. Consumers must do the same;
  `your-ui add` prints a reminder for UI SDK items.
- Use semantic utilities mapped in `themes.css` (`bg-background`,
  `text-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`,
  `rounded-md`, `shadow-sm`, `font-serif`, and so on). Do not hardcode theme
  colors in components.
- Use logical properties and Tailwind logical utilities for RTL (`ps-*`,
  `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`, `border-s`).
- Keep `globals.css` small and non-destructive. Do not add a margin or heading
  reset.
- Use `--ui-ring` and the focus tokens for focus-visible. Respect
  `prefers-reduced-motion`.
- See `docs/architecture/styling-and-tokens.md` before adding visual styles.

## Component rules (Phase 3, extended in Phase 5)

- Read `docs/architecture/component-conventions.md` before adding or changing
  components.
- Canonical source lives in `registry/components/<name>/`. Docs import it
  through the `#registry` alias; never copy component files into docs.
- Use `tailwind-variants` directly (`tv`, `cn`, `VariantProps`). No custom
  `cn` helper exists yet. Export components and variant types from `index.ts`.
- Use typed variants with `defaultVariants`; test class merging, defaults, and
  inferred types. Keep class strings static.
- Forward native attributes and events with `...rest`. Use native HTML
  semantics. Button defaults to `type="button"`. Input and Textarea support
  `bind:value` and `aria-invalid` styling. Checkbox uses native `bind:checked`
  and `bind:indeterminate`. Switch is a button with `role="switch"` and
  `bind:checked`. Spinner uses `role="status"` with an accessible label.
- Canonical source resolves `svelte`, `tailwind-variants`, `@ui-sdk/core`,
  and `@ui-sdk/svelte` from root dev dependencies in this workspace. Copied
  components declare their runtime dependencies in `registry/registry.json`;
  the CLI installs them and pins both UI SDK packages to `0.1.0-beta.25`.
- Tier 2 components use UI SDK through a `*-parts.ts` file with `createParts`
  and small styled Svelte wrapper components. Add internal context only when
  sibling parts need it. Keep wrapper APIs limited to wrapped base slots and
  documented options. Do not wrap ready-made `@ui-sdk/svelte/<name>`
  components.
- Do not name a snippet `children` when it calls a `children` prop; rename the
  prop inside the wrapper to avoid infinite recursion.
- Add unit tests in `apps/docs/src/lib/registry/` and browser tests next to
  the route. Tier 2 behavior is tested in browser tests. A consumer fixture
  check is required. Registry metadata lives in `registry/registry.json`;
  update it when component files change. Add a `docs/components/<name>.md`
  design note for each Tier 2 component.
- Storybook stories live in `apps/storybook/src/stories/`. They import
  canonical source through `#registry`; do not copy component files there.
  Update the matching story when a component changes.
- Storybook 11 includes native Svelte stories; import `defineMeta` from
  `@storybook/svelte-vite`. Do not install `@storybook/addon-svelte-csf`.
- Use extensionless relative imports inside component folders
  (`./button.variants`). Docs imports through `#registry` keep the `.ts`
  extension for SvelteKit 3.

## Workspace commands

- `pnpm install` — install dependencies.
- `pnpm dev` — start the docs app.
- `pnpm storybook` — start Storybook on port 6006.
- `pnpm build:storybook` — build static Storybook only.
- `pnpm check` — Svelte/TypeScript checks.
- `pnpm build` — production build.
- `pnpm lint` — Prettier check and ESLint.
- `pnpm format` — write Prettier formatting.
- `pnpm test:unit` — Vitest unit tests (docs and CLI).
- `pnpm test:e2e` — Playwright browser tests. Run
  `pnpm --filter docs exec playwright install` once first, or run
  `PLAYWRIGHT_CHANNEL=chrome pnpm test:e2e` to use installed Chrome.
- `pnpm validate:registry` — validate `registry/registry.json` and source files.
- `pnpm build:registry` — emit static registry JSON in `dist/registry`.

Use the smallest check that covers the change. Never claim a command passed
without inspecting its output. Report failed checks.

## UI SDK rules

- Packages: `@ui-sdk/core` and `@ui-sdk/svelte`, installed as root dev
  dependencies pinned to the same exact version (`0.1.0-beta.25`).
- Adapter entry is `@ui-sdk/svelte/primitive` (`createParts`, `Part`,
  `usePart`, `usePrimitive`, `providePartAttributes`).
- Component entries are per-component subpaths, for example
  `@ui-sdk/svelte/dialog`, `@ui-sdk/svelte/select`,
  `@ui-sdk/svelte/menu`, `@ui-sdk/svelte/popover`, `@ui-sdk/svelte/tabs`,
  `@ui-sdk/svelte/tooltip`. There is no `dropdown-menu` entry; use `menu`.
- Use UI SDK only for complex behavior (Tier 2). Simple components use native
  HTML and Svelte unless a verified reason requires otherwise.
- Do not copy UI SDK's unstyled adapter package. Build our own markup, API,
  styling, and composition.
- Import `@ui-sdk/core/layer.css` first in the app CSS entry, before Tailwind.
  Do not add `@ui-sdk/core/web.css` to our styles or consumer styles.
- Verified integration pattern and API notes live in
  `docs/architecture/ui-sdk-integration.md`. Check the installed `.d.ts` and
  package docs when changing or adding a component.

## Phases

Phase 0 through Phase 5 are complete. Phase 3 delivered Button, Input, Label,
Badge, and Separator. Phase 4 delivered the registry manifest and validation,
static registry build, and the CLI (`init`, `add`, `list`) in `packages/cli`. A
Storybook 11 component workbench was added in `apps/storybook`. Phase 5
delivered UI SDK integration and all planned Tier 2 components: Dialog,
Popover, Tabs, Dropdown Menu, Select, Tooltip, Accordion, and Combobox, plus
the remaining Tier 1 primitives Textarea, Spinner, Checkbox, and Switch, with
stories, docs examples, e2e tests, design notes, and decision records. Next is
Phase 6 (documentation site), then hosting and hardening. Do not skip phases.
