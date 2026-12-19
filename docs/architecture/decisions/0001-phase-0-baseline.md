# 0001 — Phase 0 baseline decisions

Date: 2026-12-17
Status: accepted (baseline for Phase 1)

## Context

Phase 0 found an empty workspace with only the specification in `Docs/`.
No git repository and no package manifests exist.

## Decisions

1. **Documentation path.** Project docs live in lowercase `docs/` as required
   by the spec. The input spec in `Docs/` stays where it is and is not moved
   or changed.
2. **Toolchain targets.** Plan for Node 24, pnpm 10, Svelte 5, SvelteKit 3,
   Tailwind CSS 4 with the Vite plugin, strict TypeScript, Vitest, and
   Playwright. Verify SvelteKit 3 and TypeScript 7 behavior in Phase 1; if
   TypeScript 7 causes tooling problems, use TypeScript 6 (allowed by
   SvelteKit 3 peers).
3. **UI SDK pinning.** Pin `@ui-sdk/core` and `@ui-sdk/svelte` to the same
   exact version, currently `0.1.0-beta.25`. UI SDK is beta.
4. **UI SDK role.** Use UI SDK only for complex interactive behavior
   (Tier 2). Simple components use native Svelte and HTML. Do not copy the
   unstyled adapter package or add `@ui-sdk/core/web.css` to consumer
   styles.
5. **Registry as source of truth.** Component source lives under
   `registry/`. Docs and CLI reference that source. The consumer owns copied
   files; there is no central runtime component package.
6. **Placeholders.** Keep `@YOUR_SCOPE/cli`, `https://YOUR_DOMAIN`, and
   `your-ui` as placeholders until the owner chooses names.
7. **Skill install.** The official `vercel-labs/ui@ui-sdk` agent skill is
   available but was not installed in Phase 0. Installing it requires owner
   confirmation.

## Consequences

- Phase 1 must test SvelteKit 3 scaffolding and configuration directly
  against installed package behavior.
- Dependency versions in packages and registry metadata must be updated
  deliberately when UI SDK releases a new beta.
