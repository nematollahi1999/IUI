# 0002 — Phase 1 foundation decisions

Date: 2026-12-17
Status: accepted

## Context

Phase 1 sets up the pnpm workspace, docs app, formatting, testing tools, and
registry folders. The workspace is now a local git repository (branch `main`),
with no commits yet.

## Decisions

1. **Git.** Initialized a local repository and named the default branch `main`.
   No remote and no commits were created in Phase 1.
2. **Workspace package.** The root package is private and uses the temporary
   name `ui-registry-workspace` with `packageManager: pnpm@10.34.5`.
3. **Only `apps/docs` as a package for now.** `pnpm-workspace.yaml` includes
   `packages/*`, but `packages/cli` is not created until Phase 4, because the
   spec says not to create empty packages without an immediate purpose.
4. **Docs app scaffold.** Used the official `sv@1.10.1` scaffold: minimal
   template, TypeScript, SvelteKit 3, Tailwind CSS 4 via `@tailwindcss/vite`,
   ESLint, Vitest, and Playwright. Removed the scaffold demo tests and replaced
   them with a placeholder unit test and a landing-page smoke test.
5. **Shared formatting.** Prettier config lives at the root and applies to all
   workspace files. The docs app keeps ESLint local. The stylesheet is
   `apps/docs/src/app.css` to match the spec tree (the scaffold used
   `src/routes/layout.css`).
6. **TypeScript 6.** The official SvelteKit 3 scaffold selects TypeScript
   `6.0.3`, which satisfies the SvelteKit 3 peer range
   (`^6.0.0 || ^7.1.0`). The root also uses TypeScript `6.0.3`. TypeScript 7
   was not needed for the foundation.
7. **Registry folders.** Created `registry/components`, `registry/styles`, and
   `registry/utils` with `.gitkeep` files. `registry.json` and its schema wait
   for Phase 4.

## SvelteKit 3 compatibility findings (verified)

- SvelteKit 3 does not use `svelte.config.js`. Configuration goes in
  `vite.config.ts` through `sveltekit({ ... })`, including `adapter` and
  `compilerOptions`.
- `$lib` is removed. Use `#lib`, defined in `apps/docs/package.json` `imports`
  (`#lib` and `#lib/*`). A build fails with `kit/module_removed_lib` if `$lib`
  is used.
- TypeScript imports through `#lib` need an explicit file extension, for
  example `#lib/placeholders.ts`. Without the extension `svelte-check` fails
  to resolve the module. `$app/tsconfig` enables `allowImportingTsExtensions`.
- The docs `tsconfig.json` extends `$app/tsconfig`; the generated base config
  is written to `apps/docs/node_modules/$app/tsconfig.json` during sync.
- For the future CLI and component docs, consumer aliases must be detected from
  the consumer project. SvelteKit 3 projects use `#lib`; older SvelteKit 2
  projects may use `$lib` or a custom alias. The final CLI alias default is
  decided in Phase 4.

## Consequences

- Examples in the docs app must use `#lib/...` with file extensions.
- Tailwind CSS 4 is verified by the built CSS containing utility classes such
  as `.bg-neutral-50` for the landing page.
- `@sveltejs/adapter-auto` is used for now. The final docs hosting adapter is
  chosen before deployment.
