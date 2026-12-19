# 0005 — Phase 4 registry schema and CLI

Date: 2026-12-19
Status: accepted

## Context

Phase 4 adds registry metadata, validation, a static registry build, and the
local installer CLI (`init`, `add`, `list`) with fixture integration tests.
The workspace had no registry metadata and no `packages/cli`.

## Decisions

1. **Single manifest.** `registry/registry.json` holds all item metadata.
   Component folders do not have a second `registry.json`. This avoids
   duplicate metadata and lets validation check the full dependency graph.
2. **Schema types and validator.** `packages/cli/src/registry/schema.ts` holds
   the item types and a small hand-written validator. No Zod dependency is
   added. Both the CLI and `scripts/validate-registry.ts` use this module so
   there is one validation implementation. Validation reports all issues and
   rejects duplicate names, unknown or self registry dependencies, cycles,
   bad types, and unsafe or absolute paths.
3. **Item types.** Only `registry:ui` and `registry:style` exist. File paths
   and targets are safe relative paths. A file target is relative to the
   install folder for its item type: `aliases.ui` for `registry:ui` and
   `aliases.styles` for `registry:style`.
4. **Config aliases.** `components.json` adds an `aliases.styles` field. The
   CLI accepts aliases starting with `$lib`, `#lib`, `./src`, or `src`.
   `$lib` and `#lib` resolve to `src/lib`. New SvelteKit 3 projects (with
   `#lib` in `package.json` imports) get `#lib` aliases by default; other
   projects get `$lib` aliases. Alias and target resolution rejects traversal.
5. **Styles are installed by `init`, not as a component registry dependency.**
   This avoids prompting to overwrite consumer token edits when a component is
   added later. The dependency graph resolution is still implemented and
   tested with a fixture registry that has a dependent item.
6. **CLI package and parser.** `packages/cli` is a temporary private workspace
   package named `@your-scope/cli` because npm names must be lowercase. The
   user-facing placeholder stays `@YOUR_SCOPE/cli`, exposed in
   `packages/cli/src/config/placeholders.ts`. The binary name is `your-ui`.
   The CLI has no runtime dependencies; it uses Node built-ins, `parseArgs`,
   and Node 24 native TypeScript type stripping.
7. **Registry sources.** `components.json` `registry` can be an `http(s)` URL
   or a local folder. The local source reads `registry.json` and source files.
   The remote source reads built `<base>/index.json` and `<base>/<name>.json`.
   Remote items must include file content. `--registry` overrides the config.
8. **Static build.** `scripts/build-registry.ts` validates first, then writes
   `dist/registry/index.json` and one `<name>.json` per item with file
   content. This is the deployable static output for Phase 7 hosting.
9. **Safe writes.** All destination paths are resolved inside the project root
   before writing. Conflicts are detected before any write. Existing differing
   files are never overwritten without `--overwrite` or an interactive
   confirmation, and `--overwrite` prints a warning about losing local edits.
   Files are written through a temp file and rename.
10. **Dependencies.** Missing npm dependencies are added to `package.json` and
    installed with the detected package manager (`pnpm`, `yarn`, or `npm`).
    `--no-install` updates `package.json` only; `--dry-run` changes nothing.
    The CLI does not silently edit `package.json`: it prints added packages.
11. **CSS edits.** `init` edits an existing CSS entry only after confirmation
    (`--yes` or a TTY prompt). If the CSS file does not exist, it is created
    with Tailwind and styles imports. Identical style files are skipped.
12. **Relative imports in component source are extensionless.** The fixture
    type check showed that `.ts` extensions in relative component imports fail
    unless the consumer enables `allowImportingTsExtensions`. `index.ts` and
    component files now import `./name.variants` without an extension.
    Docs imports through `#registry/...ts` keep the extension as SvelteKit 3
    requires for `#lib`-style imports.
13. **Tests.** 30 Vitest tests cover schema and config validation, dependency
    resolution, path safety, remote registry source behavior, CLI `init`,
    `add`, `list`, conflicts, `--overwrite`, `--dry-run`, traversal rejection,
    and a consumer fixture that runs `svelte-check` with 0 errors. The fixture
    runs in `.tmp/` so `svelte` and `tailwind-variants` resolve from the root
    workspace without a network install.

## Consequences

- `pnpm check` now validates the registry before workspace checks.
- `pnpm validate:registry` and `pnpm build:registry` are root scripts.
- Registry metadata must be updated when component files change.
- The CLI package is private until Phase 7 configures npm publishing.
- Local use of `init` and `add` needs `--registry <folder>` until a registry
  URL is hosted and the placeholder domain is replaced.
