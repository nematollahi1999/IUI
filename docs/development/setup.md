# Setup

## Requirements

- Node.js 24 or newer
- pnpm 10 (`packageManager` is pinned to `pnpm@10.34.5`)

## Install

```bash
pnpm install
```

This installs workspace dependencies and runs `svelte-kit sync` for the docs
app.

## Run the docs app

```bash
pnpm dev
```

Vite serves the docs app locally (default `http://localhost:5173`).

## Run Storybook

```bash
pnpm storybook
```

Storybook serves the component workbench on `http://localhost:6006`. It renders
the canonical registry source through the `#registry` alias. Use the toolbar
theme switch to check light and dark themes.

```bash
pnpm build:storybook   # build static Storybook in apps/storybook/storybook-static
```

Stories live in `apps/storybook/src/stories/`. The app uses Storybook 11 (`@storybook/svelte-vite`), native Svelte stories, Tailwind CSS 4, `@storybook/addon-docs`, `@storybook/addon-a11y`, and `@storybook/addon-themes`.

## Verify the workspace

```bash
pnpm check
pnpm build
pnpm lint
pnpm test:unit
```

`pnpm check` validates the registry manifest, then runs `svelte-kit sync` and
`svelte-check` in `apps/docs`, and `tsc --noEmit` in `packages/cli`.
`pnpm build` runs the production build for every workspace package that has a
`build` script.

Registry commands:

```bash
pnpm validate:registry   # validate manifest, files, dependencies
pnpm build:registry      # emit static registry JSON in dist/registry
```

## Current workspace layout

- `apps/docs/` — SvelteKit 3 docs app. Entry stylesheet: `src/app.css`. Routes:
  `/`, `/themes`, `/components`. The `#registry` alias points to canonical
  registry source.
- `apps/storybook/` — Storybook 11 component workbench. Stories import
  canonical source through `#registry`; `src/app.css` imports
  `@ui-sdk/core/layer.css`, Tailwind CSS 4, and registry styles.
- `registry/registry.json` — single registry manifest for styles and
  components.
- `registry/styles/` — canonical tokens, themes, and global base styles.
- `registry/components/` — Button, Input, Label, Textarea, Badge, Separator,
  Spinner, Checkbox, Switch (Tier 1) and Dialog, Popover, Tabs, Dropdown Menu,
  Select, Tooltip, Accordion, Combobox (Tier 2, UI SDK-backed).
- `registry/utils/` — empty placeholder for later shared helpers.
- `packages/cli/` — temporary private CLI package (`init`, `add`, `list`).
- `scripts/` — registry validation and static build.
- `docs/` — architecture, development notes, component design notes
  (`docs/components/`), and decisions.
- `Docs/` — original input specification, unchanged.

## Try the CLI locally

Until the registry has a hosted URL, point the CLI at the local registry
folder:

```bash
node packages/cli/src/index.ts init --cwd <project> --registry "$PWD/registry"
node packages/cli/src/index.ts add button --cwd <project> --no-install
node packages/cli/src/index.ts list --cwd <project>
```

The architecture note in `docs/architecture/registry-format.md` covers all
flags and the config format.

## SvelteKit 3 notes

- Use `#lib/...` imports instead of `$lib`.
- Import files with their extension: `#lib/placeholders.ts`.
- SvelteKit config lives in `apps/docs/vite.config.ts`; there is no
  `svelte.config.js`.
- The docs app imports registry source using `#registry/...` (Vite alias plus
  tsconfig path). Do not copy component source into `apps/docs`.
- Root dev dependencies include `svelte`, `tailwind-variants`,
  `@ui-sdk/core@0.1.0-beta.25`, and `@ui-sdk/svelte@0.1.0-beta.25` so
  canonical source outside `apps/docs` resolves bare imports under pnpm strict
  mode.
- UI SDK consumer setup:
  - Import `@ui-sdk/core/layer.css` first in the global CSS entry, before
    Tailwind CSS 4. Do not import `@ui-sdk/core/web.css`.
  - In SvelteKit, add `ssr: { noExternal: ['@ui-sdk/svelte'] }` to
    `vite.config.ts`. The package ships `.svelte` files in `dist`, and SSR
    fails with `Unknown file extension ".svelte"` without it.
  - The docs app does both; Storybook is client-only and needs only the CSS
    import.
