# 0007 — Phase 5 UI SDK components

Date: 2026-12-19
Status: accepted

## Context

Phase 5 adds behavior-heavy Tier 2 components. The registry stays source-first
and keeps its own markup, API, styling, and accessibility conventions. UI SDK
is the behavior engine only. The pinned packages are
`@ui-sdk/core@0.1.0-beta.25` and `@ui-sdk/svelte@0.1.0-beta.25`.

## Decisions

1. **Components delivered.** Dialog, Popover, Tabs, Dropdown Menu (`menu`
   primitive), and Select. Tooltip, Accordion, and Combobox remain Tier 2 work
   for a later step.
2. **Integration pattern.** Each component has a `*-parts.ts` file that calls
   `createParts(corePrimitive, tags)`. Small Svelte wrapper components add the
   public API, `class` merging, semantic token styles, logical RTL utilities,
   and part composition. Ready-made `@ui-sdk/svelte/<component>` components
   are not wrapped directly.
3. **Dependencies.** UI SDK packages are exact root dev dependencies so
   canonical source resolves them locally. Registry items declare
   `@ui-sdk/core`, `@ui-sdk/svelte`, and `tailwind-variants`; Dialog, Popover,
   and Dropdown Menu also declare `button` and reuse `buttonVariants` for
   trigger and close parts. The CLI pins both UI SDK packages to
   `0.1.0-beta.25` when adding them.
4. **Required CSS layer.** `@ui-sdk/core/layer.css` is imported first in
   `apps/docs/src/app.css` and `apps/storybook/src/app.css`, before Tailwind.
   `@ui-sdk/core/web.css` is not imported. The CSS requirement is not a
   registry schema field yet; `add` prints a reminder when an item uses the UI
   SDK, and docs record the requirement.
5. **SSR fix.** `@ui-sdk/svelte` ships `.svelte` files inside `dist`.
   SvelteKit externalized the package for SSR, and Node failed with
   `Unknown file extension ".svelte"`. `apps/docs/vite.config.ts` now sets
   `ssr: { noExternal: ['@ui-sdk/svelte'] }`. Consumers using SvelteKit need
   the same setting. The docs app returns 200 for `/components` after this fix.
6. **SelectValue recursion fix.** The wrapper snippet originally named
   `children` and called the `children` prop, which resolved to the snippet
   itself and recursed during SSR. The prop is renamed to `valueChildren` in
   the wrapper.
7. **Token.** Added `--ui-overlay` in light and dark themes and the
   `bg-overlay` Tailwind bridge for Dialog and Popover backdrops.
8. **Dropdown Menu group labels.** `dropdown-menu-context.ts` shares the group
   id from `DropdownMenuGroup` to `DropdownMenuLabel` so `role="group"` gets
   `aria-labelledby`.
9. **Scope of wrapped UI SDK features.** Only base schema slots are wrapped.
   Features that need `instance.use(feature)` (tab indicator/icons, menu
   checkbox/radio items and submenus, select multiple/search/clear/item
   indicators/icons) are not exposed. Select supports single selection only.
10. **Verification.** Storybook `svelte-check` passed with 0 errors and 0
    warnings. The static Storybook build and headless Chrome checks verified
    Dialog, Popover, Tabs, Dropdown Menu, and Select interactions. Docs
    `svelte-check` passed. All 12 docs Playwright tests passed in local Chrome,
    including the five new Tier 2 tests. CLI unit tests passed, and the
    consumer fixture installs all ten components and type-checks with 0 errors.

## Consequences

- Tier 2 source is larger than Tier 1 source; update the `*-parts.ts` type
  boundary and wrapper props together with the pinned UI SDK version.
- Consumer setup gains two UI SDK requirements: the `layer.css` import and,
  for SvelteKit, `ssr.noExternal`.
- `registry/registry.json`, stories, docs examples, e2e tests, and design
  notes must be updated together when Tier 2 components change.
- The next Tier 2 step is Tooltip, Accordion, and Combobox. The consumer
  browser-build check remains a Phase 7 hardening task.
