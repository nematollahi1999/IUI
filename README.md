# Source-First Svelte Component Registry

An original, accessible Svelte 5 component registry. Components are copied
into consumer projects as editable source files. The registry is the single
source of truth.

Status: Phase 5 is in place. The registry has seventeen components: Tier 1
Button, Input, Label, Textarea, Badge, Separator, Spinner, Checkbox, and
Switch, plus UI SDK-backed Tier 2 Dialog, Popover, Tabs, Dropdown Menu,
Select, Tooltip, Accordion, and Combobox. It also has design tokens, registry
metadata and validation, a static registry build, the CLI (`init`, `add`,
`list`), a Storybook workbench, and live docs examples. All planned Tier 1 and
Tier 2 components are built; the full docs site is Phase 6.

## Placeholders

These names are temporary until the owner chooses final names:

- CLI npm package: `@YOUR_SCOPE/cli`
- Registry host: `https://YOUR_DOMAIN`
- CLI executable: `your-ui`

The root workspace package uses the temporary private name
`ui-registry-workspace`.

## Workspace layout

```text
apps/docs/       SvelteKit 3 documentation app (Tailwind CSS 4)
apps/storybook/  Storybook 11 component workbench (Vite + Svelte 5)
packages/cli/    Temporary private CLI package (init, add, list)
registry/        Canonical component source, styles, and registry.json
docs/            Architecture, development notes, and decision log
scripts/         Registry validation and static build
Docs/            Input specification (preserved, not changed)
```

## Requirements

- Node.js 24 or newer
- pnpm 10

## Commands

```bash
pnpm install          # install all workspace dependencies
pnpm dev             # start the docs app
pnpm storybook       # start Storybook on http://localhost:6006
pnpm build           # production build for all workspaces
pnpm build:storybook # build static Storybook only
pnpm check           # Svelte/TypeScript checks for all workspaces
pnpm lint             # Prettier check and ESLint for all workspaces
pnpm format           # format the workspace with Prettier
pnpm test:unit        # Vitest unit tests
pnpm test:e2e         # Playwright browser tests (install browsers first)
pnpm validate:registry # validate registry manifest and files
pnpm build:registry   # emit static registry JSON in dist/registry
```

Playwright browsers are not installed automatically. Run
`pnpm --filter docs exec playwright install` before `pnpm test:e2e`.
Alternatively, use installed Chrome:
`PLAYWRIGHT_CHANNEL=chrome pnpm test:e2e`.

Docs app pages: `/` overview, `/themes` theme preview, `/components` live
component examples.

Storybook app: `pnpm storybook` opens the component workbench with generated
docs, controls, accessibility checks, and a light/dark theme switch. Stories
live in `apps/storybook/src/stories/` and render canonical registry source.

UI SDK-backed components need `@import '@ui-sdk/core/layer.css';` first in
the app CSS entry, before Tailwind. In SvelteKit, also set
`ssr: { noExternal: ['@ui-sdk/svelte'] }` in `vite.config.ts`. The docs and
Storybook apps already do this, and `your-ui add` prints a CSS reminder.

## Documentation

- `AGENTS.md` — engineering rules for agents.
- `docs/architecture/overview.md` — architecture and toolchain.
- `docs/architecture/component-conventions.md` — component API and variant rules.
- `docs/architecture/styling-and-tokens.md` — design direction and tokens.
- `docs/architecture/ui-sdk-integration.md` — verified UI SDK APIs.
- `docs/architecture/registry-format.md` — registry manifest, `components.json`, CLI, and build output.
- `docs/components/` — design notes for Dialog, Popover, Tabs, Dropdown Menu, and Select.
- `docs/architecture/decisions/` — decision log.
- `docs/development/setup.md` — local setup.
- `docs/development/testing.md` — test setup.
- `Docs/svelte-source-first-ui-library-workflow.md` — full specification.
