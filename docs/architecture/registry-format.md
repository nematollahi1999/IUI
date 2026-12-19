# Registry Format

Status: Phase 4 complete; updated in Phase 5 for UI SDK-backed items.
Defines the registry manifest, `components.json`, the `packages/cli` contract,
and the static registry build output.

## Source layout

`registry/registry.json` is the single manifest. Each item lists its source
files, npm dependencies, and registry dependencies. Component source files
live in `registry/components/<name>/`; style files live in `registry/styles/`.

There is no per-component `registry.json`. Keeping one manifest avoids
duplicating metadata and lets `scripts/validate-registry.ts` check the whole
dependency graph at once.

```text
registry/
  registry.json
  components/button/button.svelte, button.variants.ts, index.ts
  components/input/...
  components/label/...
  components/textarea/...
  components/badge/...
  components/separator/...
  components/spinner/...
  components/checkbox/...
  components/switch/...
  components/dialog/...
  components/popover/...
  components/tabs/...
  components/dropdown-menu/...
  components/select/...
  styles/tokens.css, themes.css, globals.css
  utils/                  # empty placeholder
```

## Item schema

Top level:

```json
{
	"name": "your-ui",
	"items": []
}
```

Each item has these fields:

| Field                  | Type     | Rules                                                           |
| ---------------------- | -------- | --------------------------------------------------------------- |
| `name`                 | string   | kebab-case, unique in the manifest                              |
| `type`                 | string   | `registry:ui` or `registry:style`                               |
| `description`          | string   | Short, non-empty                                                |
| `files`                | array    | Non-empty; each file has `path`, `type`, `target`               |
| `dependencies`         | string[] | npm package names, for example `tailwind-variants`              |
| `registryDependencies` | string[] | Names of other items; must exist, no self-dependency, no cycles |

File fields:

| Field     | Rules                                                                              |
| --------- | ---------------------------------------------------------------------------------- |
| `path`    | Safe relative path inside the registry folder, for example `components/button/...` |
| `type`    | Same item types as above                                                           |
| `target`  | Safe relative path, relative to the item-type install folder (see below)           |
| `content` | Not stored in `registry/registry.json`; added by local reads and the build output  |

`path` and `target` must not be absolute, must not contain `..` segments or
backslashes, and are checked again when joined to a destination folder so a
registry entry cannot escape the project root.

### Target resolution

The install folder depends on the item type:

| Item type        | Install folder   | Alias used           |
| ---------------- | ---------------- | -------------------- |
| `registry:ui`    | `aliases.ui`     | `#lib/components/ui` |
| `registry:style` | `aliases.styles` | `#lib/styles`        |

Example: `button/button.svelte` with default aliases lands at
`src/lib/components/ui/button/button.svelte` for a SvelteKit 3 project.

## Dependencies

Current items:

| Item            | Type             | npm dependencies                                      | Registry dependencies |
| --------------- | ---------------- | ----------------------------------------------------- | --------------------- |
| `styles`        | `registry:style` | —                                                     | —                     |
| `button`        | `registry:ui`    | `tailwind-variants`                                   | —                     |
| `input`         | `registry:ui`    | `tailwind-variants`                                   | —                     |
| `label`         | `registry:ui`    | `tailwind-variants`                                   | —                     |
| `badge`         | `registry:ui`    | `tailwind-variants`                                   | —                     |
| `separator`     | `registry:ui`    | `tailwind-variants`                                   | —                     |
| `textarea`      | `registry:ui`    | `tailwind-variants`                                   | —                     |
| `spinner`       | `registry:ui`    | `tailwind-variants`                                   | —                     |
| `checkbox`      | `registry:ui`    | `tailwind-variants`                                   | —                     |
| `switch`        | `registry:ui`    | `tailwind-variants`                                   | —                     |
| `dialog`        | `registry:ui`    | `@ui-sdk/core`, `@ui-sdk/svelte`, `tailwind-variants` | `button`              |
| `popover`       | `registry:ui`    | `@ui-sdk/core`, `@ui-sdk/svelte`, `tailwind-variants` | `button`              |
| `tabs`          | `registry:ui`    | `@ui-sdk/core`, `@ui-sdk/svelte`, `tailwind-variants` | —                     |
| `dropdown-menu` | `registry:ui`    | `@ui-sdk/core`, `@ui-sdk/svelte`, `tailwind-variants` | `button`              |
| `select`        | `registry:ui`    | `@ui-sdk/core`, `@ui-sdk/svelte`, `tailwind-variants` | —                     |
| `tooltip`       | `registry:ui`    | `@ui-sdk/core`, `@ui-sdk/svelte`, `tailwind-variants` | `button`              |
| `accordion`     | `registry:ui`    | `@ui-sdk/core`, `@ui-sdk/svelte`, `tailwind-variants` | —                     |
| `combobox`      | `registry:ui`    | `@ui-sdk/core`, `@ui-sdk/svelte`, `tailwind-variants` | `button`              |

Components do not list `styles` as a registry dependency. `init` installs the
styles, and `add` does not overwrite consumer token edits. The CLI resolves
registry dependencies in install order (dependencies first) and rejects
cycles; fixture tests cover this with a temporary registry.

UI SDK packages are pinned to the same exact version (`0.1.0-beta.25`). The
CLI writes that exact version to `package.json` instead of `latest` when it
adds `@ui-sdk/core` or `@ui-sdk/svelte`. UI SDK-backed items also need
`@import '@ui-sdk/core/layer.css';` at the top of the consumer CSS entry, and
SvelteKit projects need `ssr.noExternal: ['@ui-sdk/svelte']` in the Vite
config. The CSS requirement is not yet a registry schema field; `add` prints a
reminder when an item uses `@ui-sdk/core`.

## `components.json`

The consumer config is created by `init` and validated on read. Aliases may
start with `$lib`, `#lib`, `./src`, or `src`. `$lib` and `#lib` both resolve
to `src/lib`.

```json
{
	"$schema": "https://YOUR_DOMAIN/components.schema.json",
	"style": "default",
	"tailwind": {
		"css": "src/app.css",
		"baseColor": "neutral"
	},
	"aliases": {
		"components": "#lib/components",
		"ui": "#lib/components/ui",
		"utils": "#lib/utils",
		"styles": "#lib/styles"
	},
	"registry": "https://YOUR_DOMAIN/r"
}
```

- SvelteKit 3 projects (with `#lib` in `package.json` `imports`) get `#lib`
  aliases by default. Older SvelteKit projects get `$lib` aliases.
- `registry` can be an `http(s)` URL (the built static output) or a local
  folder path containing `registry.json`, resolved from the project root.
- `init` reuses an existing valid config. Flags only override `tailwind.css`
  and `registry`; pass `--overwrite` to replace conflicting style files.

## CLI behavior

Package: temporary private workspace package `@your-scope/cli`, binary
`your-ui`. The user-facing placeholder constant is still `@YOUR_SCOPE/cli` in
`packages/cli/src/config/placeholders.ts`. The CLI has no runtime npm
dependencies. It uses Node 24 built-ins, including `util.parseArgs` and
native TypeScript type stripping.

### `init`

```bash
your-ui init [--cwd <dir>] [--registry <url|folder>] [--css <path>] [--yes] [--overwrite]
```

- Requires `svelte` or `@sveltejs/kit` in `package.json`.
- Detects the CSS entry (`src/app.css`, else a `src/**/*.css` file importing
  `tailwindcss`, else `src/app.css`). Warns if Tailwind CSS 4 is not detected.
- Fetches the `styles` item before writing anything. A bad registry spec fails
  without partial changes.
- Copies `tokens.css`, `themes.css`, and `globals.css` into the `styles` alias
  folder. Identical files are skipped. Differing files need `--overwrite` or
  an interactive confirmation.
- Adds `@import '<relative path>/globals.css';` after the Tailwind import. It
  edits an existing CSS file only after confirmation (`--yes` or TTY prompt).
  If the CSS file does not exist, it is created with both imports.

### `add`

```bash
your-ui add <component...> [--cwd <dir>] [--registry <url|folder>] [--overwrite] [--dry-run] [--no-install]
```

- Resolves registry dependencies first.
- Preflights every destination path and conflict before writing.
- Never overwrites a differing file without `--overwrite` or an interactive
  confirmation. `--overwrite` prints a warning that local edits may be lost.
- Copies identical files as skipped.
- Adds missing npm dependencies to `package.json` and runs the detected package
  manager (`pnpm`, `yarn`, or `npm`). `@ui-sdk/core` and `@ui-sdk/svelte` are
  pinned to `0.1.0-beta.25`; other missing packages use `latest`. `--no-install`
  updates `package.json` only. `--dry-run` writes nothing.
- Prints a reminder to import `@ui-sdk/core/layer.css` when an item depends on
  the UI SDK.
- Writes files through a temp file plus rename (atomic per file).

### `list`

```bash
your-ui list [--cwd <dir>] [--registry <url|folder>]
```

Prints item name, type, and description from the registry index.

## Static registry build

```bash
pnpm validate:registry   # validates manifest, files, and dependency graph
pnpm build:registry      # emits dist/registry
```

The build output is deployable as a static folder:

```text
dist/registry/
  index.json       # { name, items: [{ name, type, description }] }
  styles.json      # full item with file content
  button.json
  input.json
  label.json
  badge.json
  separator.json
  dialog.json
  popover.json
  tabs.json
  dropdown-menu.json
  select.json
  tooltip.json
  accordion.json
  combobox.json
  textarea.json
  spinner.json
  checkbox.json
  switch.json
```

Each `<name>.json` contains the item fields plus `files[].content`. The remote
registry source fetches `<base>/index.json` and `<base>/<name>.json`, validates
them, and requires file content.

## Validation

`scripts/validate-registry.ts` and the CLI share
`packages/cli/src/registry/schema.ts`. There is no Zod dependency; the
validator is a small local module that reports all issues at once.

Checks:

- Manifest shape, unique kebab-case item names, allowed types, descriptions.
- Safe relative file `path` and `target`, and unique targets per item.
- npm dependency syntax and registry dependency references.
- No self-dependencies and no cycles.
- Source files exist inside the registry folder.

The CLI also validates downloaded item JSON and rejects missing file content.
