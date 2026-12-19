# Architecture Overview

Status: Phase 0 through Phase 5 complete. Phase 5 delivered UI SDK
integration and all eight Tier 2 components: Dialog, Popover, Tabs, Dropdown
Menu, Select, Tooltip, Accordion, and Combobox, plus the remaining Tier 1
primitives Textarea, Spinner, Checkbox, and Switch. Phase 6 (docs site) is
next.

## Workspace status

- Local git repository initialized on branch `main`. No remote and no commits
  yet.
- pnpm workspace with three workspaces: `apps/docs`, `apps/storybook`, and
  `packages/cli`. `packages/cli` is a temporary private workspace package
  (`@your-scope/cli`) with no runtime dependencies.
- Root config: `package.json`, `pnpm-workspace.yaml`, strict `tsconfig.json`,
  `prettier.config.js`, `.gitignore`, `.prettierignore`, `README.md`.
- Docs app: SvelteKit 3, Tailwind CSS 4 via `@tailwindcss/vite`, ESLint,
  Vitest, and Playwright, scaffolded with `sv@1.10.1`.
- Registry styles are in place: `registry/styles/tokens.css`,
  `themes.css`, and `globals.css`.
- Registry components: Button, Input, Label, Textarea, Badge, Separator,
  Spinner, Checkbox, and Switch (Tier 1) plus Dialog, Popover, Tabs, Dropdown
  Menu, Select, Tooltip, Accordion, and Combobox (Tier 2, UI SDK-backed) in
  `registry/components/`. Tier 1 components use native HTML, Svelte, and typed
  `tailwind-variants` recipes with semantic tokens. `registry/utils` is still
  an empty placeholder.
- Registry manifest: `registry/registry.json` lists the `styles` item and all
  seventeen components with file paths, targets, and dependencies. Format
  details are in `docs/architecture/registry-format.md`. UI SDK items declare
  `@ui-sdk/core`, `@ui-sdk/svelte`, and `tailwind-variants`; Dialog, Popover,
  Tooltip, and Combobox also depend on `button`.
- Registry scripts: `scripts/validate-registry.ts` and
  `scripts/build-registry.ts` are root scripts (`validate:registry`,
  `build:registry`). The build emits `dist/registry/index.json` and one JSON
  file per item with file content.
- CLI: `packages/cli` implements `init`, `add`, and `list` with safe copying,
  path-traversal checks, registry dependency ordering, conflict protection,
  `--overwrite`, `--dry-run`, `--no-install`, and a local or remote registry
  source.
- Docs app pages: `/` overview, `/themes` theme preview, `/components` live
  component examples for all seventeen components. Components are imported from
  canonical registry source through the `#registry` alias.
- Storybook app: `apps/storybook` uses Storybook 11.0.7 with
  `@storybook/svelte-vite`, Tailwind CSS 4, and the `#registry` alias. Stories
  cover all seventeen components with generated Docs, controls, accessibility
  checks, and a light/dark theme switch. Storybook 11 includes native Svelte
  stories; `@storybook/addon-svelte-csf` is not used.
- Root package has `svelte`, `tailwind-variants`, `@ui-sdk/core`, and
  `@ui-sdk/svelte` dev dependencies so canonical source outside the docs
  package resolves bare imports locally. UI SDK packages are pinned exact to
  `0.1.0-beta.25`.
- Input specification in `Docs/svelte-source-first-ui-library-workflow.md` is
  preserved unchanged.

## Detected toolchain

Host tools (verified on 2026-12-17):

| Tool     | Version  |
| -------- | -------- |
| Node.js  | v24.21.0 |
| pnpm     | 10.34.5  |
| npm      | 11.19.0  |
| git      | 2.53.0   |
| corepack | 0.36.0   |

Installed workspace versions (resolved in `pnpm-lock.yaml`):

| Package                        | Version       | Notes                                                                                                              |
| ------------------------------ | ------------- | ------------------------------------------------------------------------------------------------------------------ |
| `svelte`                       | 5.61.1        | Meets UI SDK peer `svelte >=5.33`.                                                                                 |
| `@sveltejs/kit`                | 3.5.3         | SvelteKit 3.                                                                                                       |
| `@sveltejs/vite-plugin-svelte` | 7.3.3         |                                                                                                                    |
| `vite`                         | 8.4.4         |                                                                                                                    |
| `typescript`                   | 6.0.3         | Strict mode. SvelteKit 3 allows TS 6 or 7.1.                                                                       |
| `svelte-check`                 | 4.8.1         |                                                                                                                    |
| `tailwind-variants`            | 4.1.0         | Typed variants and class merging. Runtime dep for copied components; root dev dep for canonical source resolution. |
| `tailwindcss`                  | 4.3.5         | CSS-first config, Vite plugin.                                                                                     |
| `@tailwindcss/vite`            | 4.3.5         |                                                                                                                    |
| `vitest`                       | 5.1.2         | Unit tests.                                                                                                        |
| `@playwright/test`             | 1.66.0        | Browser tests.                                                                                                     |
| `eslint`                       | 10.17.0       | Docs app lint config.                                                                                              |
| `prettier`                     | 3.10.3        | Shared root config with Svelte and Tailwind plugins.                                                               |
| `@sveltejs/adapter-auto`       | 8.0.1         | Temporary until docs hosting is chosen.                                                                            |
| `@ui-sdk/core`                 | 0.1.0-beta.25 | Installed root dev dependency, exact pin; runtime dep for copied Tier 2 components.                                |
| `@ui-sdk/svelte`               | 0.1.0-beta.25 | Installed root dev dependency, exact pin; Svelte behavior adapter for Tier 2 components.                           |
| `storybook`                    | 11.0.7        | Component workbench in `apps/storybook`; Vite 8 and Svelte 5 supported.                                            |
| `@storybook/svelte-vite`       | 11.0.7        | Storybook framework with built-in Svelte stories (`defineMeta`).                                                   |

## SvelteKit 3 compatibility findings (verified)

- `$lib` is removed. SvelteKit 3 uses `#lib` (defined in `package.json`
  `imports`). Using `$lib` fails the build with `kit/module_removed_lib`.
- TypeScript imports through `#lib` need an explicit file extension, for
  example `#lib/placeholders.ts`. `svelte-check` cannot resolve `#lib/...`
  without it.
- There is no `svelte.config.js`. SvelteKit config lives in `vite.config.ts`
  via `sveltekit({ compilerOptions, adapter })`.
- `tsconfig.json` extends `$app/tsconfig`. The generated base file is written
  to `apps/docs/node_modules/$app/tsconfig.json` during sync.
- Tailwind CSS 4 uses `@import 'tailwindcss'` in `apps/docs/src/app.css` and
  the `tailwindcss()` Vite plugin. No `tailwind.config.js`.
- Playwright config uses port `4173` and runs `pnpm run build && pnpm run
preview`. It accepts `PLAYWRIGHT_CHANNEL=chrome` to use installed Chrome;
  default is bundled Chromium.
- ESLint requires `resolve()` from `$app/paths` for internal links. Raw
  internal `href` values fail `svelte/no-navigation-without-resolve`.
- Docs import canonical registry source with the `#registry` alias from
  `vite.config.ts`; `tsconfig.json` maps `#registry/*` and includes
  `../../registry`. The alias works in Vite, Vitest, and `svelte-check`.
- Canonical registry source outside `apps/docs` needs `svelte`,
  `tailwind-variants`, `@ui-sdk/core`, and `@ui-sdk/svelte` installed at the
  workspace root for bare import resolution under pnpm strict mode.
- `@ui-sdk/svelte` ships `.svelte` files in `dist`. SvelteKit must process it
  through Vite instead of externalizing it for SSR: `ssr: { noExternal:
['@ui-sdk/svelte'] }` in `apps/docs/vite.config.ts`. Without this, SSR fails
  with `Unknown file extension ".svelte"`.
- UI SDK components need `@import '@ui-sdk/core/layer.css';` first in the
  global CSS entry, before Tailwind CSS 4. The docs and Storybook apps import
  it in `src/app.css`. The registry does not import `@ui-sdk/core/web.css`.

## Design tokens and themes

Working visual direction: **Warm Paper and Ink** (warm paper and ink surfaces,
pine teal primary, apricot accent, system sans UI text, system serif display
headings, quiet borders and shadows).

- `registry/styles/tokens.css` holds non-color tokens.
- `registry/styles/themes.css` holds semantic light and dark colors and the
  Tailwind CSS 4 `@theme inline` bridge.
- `registry/styles/globals.css` imports both and adds small opt-in base styles
  in `@layer base` (body, focus-visible, disabled, reduced motion). It has no
  destructive reset.
- Light tokens apply to `:root, [data-theme='light']`; dark tokens apply to
  `[data-theme='dark']`. The attribute can be on `<html>` or a container.
- Phase 5 added `--ui-overlay` (bridged as `bg-overlay`) for dialog backdrops
  and other dim layers.
- Consumers can override tokens with CSS custom properties on `:root` or a
  subtree.
- Details, scale tables, contrast ratios, and RTL rules are in
  `docs/architecture/styling-and-tokens.md`.

## Variant system and components

- `tailwind-variants@4.1.0` provides `tv`, `cn`, and `VariantProps`. No custom
  `cn` helper is used; components import from `tailwind-variants` directly.
- Component folders hold `*.svelte`, optional `*.variants.ts`, and `index.ts`
  with named exports. Tier 2 components also have a `*-parts.ts` file that
  calls `createParts` on the UI SDK core primitive, plus small styled wrapper
  components and (for Dropdown Menu) a context module.
- Button: `variant` (primary, secondary, outline, ghost, destructive), `size`
  (sm, md, lg, icon), default `type="button"`.
- Input: native input with `bind:value`, disabled, file input, and
  `aria-invalid` states. Textarea mirrors Input for multi-line text. Badge:
  secondary (default), primary, outline, destructive. Separator: horizontal
  and vertical, optional decorative mode. Spinner: `role="status"` with three
  sizes. Checkbox: native checkbox with `bind:checked` and
  `bind:indeterminate`. Switch: button with `role="switch"` and
  `bind:checked`.
- Tier 2: Dialog, Popover, Tabs, Dropdown Menu (`menu` primitive), Select,
  Tooltip, Accordion, and Combobox. Their design notes are in
  `docs/components/*.md`. Select is single-value only for now; Combobox is
  single-value with filtering, groups, trigger, and clear; Dropdown Menu
  covers items, groups, labels, separators, and shortcuts. UI SDK optional
  feature slots (tab icons/indicator, checkbox and radio menu items, combobox
  multiple selection/chips, select indicators/icons, multiple select) are not
  exposed yet.
- Component rules are in `docs/architecture/component-conventions.md`.
- Registry metadata, validation, the static build, and the CLI are in place.
- Component relative imports are extensionless (`./button.variants`) so copied
  source type-checks in consumer projects without extra TypeScript options.
  Docs imports through `#registry` keep the `.ts` extension for SvelteKit 3.

## Product architecture

Source-first Svelte 5 component registry, inspired by shadcn/ui but with an
original design language.

- `registry/` is the single source of truth for component source.
- `packages/cli/` is a TypeScript Node CLI published to npm. It copies
  component source into consumer projects and manages `components.json`.
- `apps/docs/` is the SvelteKit documentation app. It renders examples from
  the canonical registry source, not a copy.
- `scripts/` builds and validates the registry output.
- Consumers own the copied files. No runtime dependency on a central
  `@YOUR_SCOPE/ui` package.
- Placeholders (`@YOUR_SCOPE/cli`, `https://YOUR_DOMAIN`, `your-ui`) stay
  centralized and replaceable until the owner chooses names. In the docs app
  they are in `apps/docs/src/lib/placeholders.ts`.

## Current file tree

```text
project-root/
├── apps/
│   ├── storybook/
│   │   ├── .storybook/           # main.ts (addons, framework), preview.ts (CSS, themes)
│   │   ├── src/
│   │   │   ├── stories/          # *.stories.svelte for all seventeen components
│   │   │   └── app.css           # Tailwind CSS 4 + registry styles import
│   │   ├── vite.config.ts        # Svelte + Tailwind + #registry alias
│   │   ├── tsconfig.json
│   │   └── package.json
│   └── docs/
│       ├── src/
│       │   ├── lib/              # placeholders.ts, registry component variant tests
│       │   ├── routes/           # +page.svelte, /themes, /components, e2e tests
│       │   ├── app.css           # Tailwind CSS 4 entry + registry styles import
│       │   ├── app.d.ts
│       │   └── app.html
│       ├── static/
│       ├── eslint.config.js
│       ├── playwright.config.ts
│       ├── vite.config.ts        # SvelteKit 3 + Tailwind + Vitest + #registry alias
│       └── package.json
├── packages/
│   └── cli/
│       ├── src/
│       │   ├── commands/         # init.ts, add.ts, list.ts
│       │   ├── config/           # components.json schema, load, placeholders
│       │   ├── registry/         # schema, local/remote sources, resolve, plan
│       │   ├── utils/            # paths, files, package.json, prompts
│       │   └── index.ts          # entry, parseArgs, help
│       ├── tests/                # schema, resolve, source, cli, fixture check
│       ├── tsconfig.json
│       ├── vitest.config.ts
│       └── package.json
├── registry/
│   ├── registry.json             # single item manifest (styles + components)
│   ├── components/
│   │   ├── accordion/            # accordion-parts.ts, wrappers, index.ts
│   │   ├── badge/                # badge.svelte, badge.variants.ts, index.ts
│   │   ├── button/               # button.svelte, button.variants.ts, index.ts
│   │   ├── checkbox/             # checkbox.svelte, index.ts
│   │   ├── combobox/             # combobox-parts.ts, context, wrappers, index.ts
│   │   ├── dialog/               # dialog-parts.ts, styled wrapper components, index.ts
│   │   ├── dropdown-menu/        # dropdown-menu-parts.ts, context, wrappers, index.ts
│   │   ├── input/                # input.svelte, index.ts
│   │   ├── label/                # label.svelte, index.ts
│   │   ├── popover/              # popover-parts.ts, wrappers, index.ts
│   │   ├── select/               # select-parts.ts, wrappers, index.ts
│   │   ├── separator/            # separator.svelte, separator.variants.ts, index.ts
│   │   ├── spinner/              # spinner.svelte, spinner.variants.ts, index.ts
│   │   ├── switch/               # switch.svelte, index.ts
│   │   ├── tabs/                 # tabs-parts.ts, wrappers, index.ts
│   │   ├── textarea/             # textarea.svelte, index.ts
│   │   └── tooltip/              # tooltip-parts.ts, wrappers, index.ts
│   ├── styles/
│   │   ├── tokens.css            # type, spacing, radii, shadows, motion, icons
│   │   ├── themes.css            # light/dark semantic colors + Tailwind bridge
│   │   └── globals.css           # opt-in base styles
│   └── utils/                    # placeholder (.gitkeep)
├── docs/
│   ├── architecture/
│   │   ├── overview.md
│   │   ├── component-conventions.md
│   │   ├── styling-and-tokens.md
│   │   ├── ui-sdk-integration.md
│   │   ├── registry-format.md
│   │   └── decisions/
│   │       ├── 0001-phase-0-baseline.md
│   │       ├── 0002-phase-1-foundation.md
│   │       ├── 0003-phase-2-visual-foundation.md
│   │       ├── 0004-phase-3-components.md
│   │       ├── 0005-phase-4-registry-cli.md
│   │       ├── 0006-storybook-workbench.md
│   │       ├── 0007-phase-5-ui-sdk-components.md
│   │       ├── 0008-phase-5-tooltip-accordion-combobox.md
│   │       └── 0009-remaining-tier-1-primitives.md
│   ├── components/
│   │   ├── dialog.md
│   │   ├── popover.md
│   │   ├── tabs.md
│   │   ├── dropdown-menu.md
│   │   └── select.md
│   └── development/
│       ├── setup.md
│       └── testing.md
├── scripts/
│   ├── validate-registry.ts
│   └── build-registry.ts
├── pnpm-workspace.yaml
├── package.json
├── tsconfig.json
├── prettier.config.js
├── .gitignore
├── .prettierignore
├── AGENTS.md
└── README.md
```

## Phase roadmap (short)

- Phase 0: workspace reconnaissance and compatibility (done).
- Phase 1: pnpm workspace, strict TypeScript, lint/format, SvelteKit docs
  scaffold, Tailwind 4, Vitest/Playwright, registry folders (done).
- Phase 2: design direction, semantic light/dark tokens, global base styles,
  and theme preview page (done).
- Phase 3: variant system and first Tier 1 components (Button, Input, Label,
  Badge, Separator) (done).
- Phase 4: registry schema, validation, static build, and CLI (`init`, `add`,
  `list`) with fixture tests (done).
- Phase 5: UI SDK integration and Tier 2 complex components (Dialog,
  Popover, Tabs, Dropdown Menu, Select, Tooltip, Accordion, Combobox) (done).
- Phase 6: documentation site.
- Phase 7: hosted registry and CLI release.
- Phase 8: release hardening.

## Open assumptions

- Package name and domain stay as placeholders.
- No visual reference was supplied. Phase 2 chose the working direction
  "Warm Paper and Ink" as an easy-to-re-skin starting point.
- `@sveltejs/adapter-auto` is temporary; the docs hosting adapter is chosen
  before deployment.
- Storybook 11 is used only as a component workbench. It is a separate app
  from the docs site and does not depend on SvelteKit.
- The final consumer alias default is decided in Phase 4. SvelteKit 3 uses
  `#lib`, while the spec's `components.json` example uses `$lib`.
- Bundled Playwright browsers are not installed. Theme and component browser
  tests ran against local Chrome with `PLAYWRIGHT_CHANNEL=chrome`.
- All planned Tier 1 and Tier 2 components are built. Optional UI SDK
  features such as combobox multiple selection and select search are noted in
  the component design docs.
- UI SDK-backed items require a manual `@ui-sdk/core/layer.css` import and
  SvelteKit `ssr.noExternal: ['@ui-sdk/svelte']` config. The CLI prints a
  reminder for the CSS import but does not edit the CSS file silently.
- The CLI pins `@ui-sdk/core` and `@ui-sdk/svelte` to `0.1.0-beta.25` when it
  adds them. Update the version in the root workspace and CLI together when
  upgrading UI SDK.
- `registry/utils` has no shared helper yet; `tailwind-variants` provides
  `cn` and `tv`.
- The CLI package name is the temporary lowercase `@your-scope/cli` for local
  workspace use. User-facing placeholders stay `@YOUR_SCOPE/cli`,
  `https://YOUR_DOMAIN`, and `your-ui`.
- Until the registry is hosted, local CLI use needs `--registry <folder>`.
- Remote registry hosting, npm publishing, and the docs site expansion are
  Phase 6 and Phase 7 work.
- ESLint runs in `apps/docs` only. Registry source is covered by Prettier,
  `svelte-check`, Vitest, and Playwright, but not ESLint yet.
