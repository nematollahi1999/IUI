# 0004 — Phase 3 variant system and first components

Date: 2026-12-17
Status: accepted

## Context

Phase 3 adds the variant engine and the first five Tier 1 primitives: Button,
Input, Label, Badge, and Separator. Components are canonical source under
`registry/`, but docs must render the same source without copying it.

## Decisions

1. **Variant engine.** Use `tailwind-variants@4.1.0`. It exports `tv`, `cn`,
   and `VariantProps`, and includes class conflict merging. No custom `cn`
   helper or `registry/utils` file is needed yet.
2. **Class extension.** Components accept `class?: ClassValue`, normalize it
   with `cn(className)`, and pass it to the `tv` recipe so consumer classes win
   on conflicts. `Input` and `Label` use `cn(base, className)` directly because
   they have no visual variants.
3. **Docs alias.** Docs import canonical registry source through `#registry`.
   `apps/docs/vite.config.ts` defines the Vite alias, `apps/docs/tsconfig.json`
   maps `#registry/*` and includes `../../registry`, and `src/app.css` adds
   `@source '../../../registry'`. No component source is copied into docs.
4. **Root resolution.** Canonical registry files sit outside a package, so
   `svelte` and `tailwind-variants` are added to the root workspace as dev
   dependencies. This lets `svelte-check` and Vite resolve bare imports from
   canonical source locally. Components still declare `tailwind-variants` as a
   runtime dependency for consumers; Phase 4 will install it through the CLI.
5. **Button API.** Five variants: `primary`, `secondary`, `outline`, `ghost`,
   `destructive`. Four sizes: `sm` (2rem), `md` (2.25rem), `lg` (2.75rem),
   `icon` (2.25rem square). Defaults: `primary` and `md`. The native default
   `type` is overridden to `button` to avoid accidental form submits; consumers
   pass `type="submit"` or `type="reset"` when needed. No compound variants are
   needed.
6. **Badge API.** Four variants: `secondary` (default), `primary`, `outline`,
   `destructive`. Badge is a non-interactive `<span>`.
7. **Input API.** Native input styling with native attributes, `bind:value`
   support, disabled styling, file input styles, and `aria-invalid` styling.
   The default control height is `--ui-control-md`. The bindable value type is
   `string | number | null | undefined`.
8. **Label API.** Native `<label>` with `for`, wrapping, and forwarded
   attributes. No generated IDs or custom click behavior.
9. **Separator API.** Horizontal and vertical orientations via a variant
   recipe. Non-decorative mode renders `role="separator"` and
   `aria-orientation`; `decorative` renders `role="none"` and omits
   `aria-orientation`.
10. **Tests.** Unit tests for variant defaults, variants, size classes, class
    merging, and inferred types live in `apps/docs/src/lib/registry/components.spec.ts`.
    Playwright tests in `apps/docs/src/routes/components/components.e2e.ts`
    check rendered variants, sizes, disabled states, input binding, labels,
    invalid border and focus-visible colors, separator semantics, and dark
    theme token behavior.
11. **Consumer fixture.** A temporary consumer fixture copied components into
    `src/lib/components/ui/<name>/` and styles into `src/styles/`, with a
    `$lib` alias. `svelte-check` reported 0 errors, `vite build` succeeded, and
    a Chrome smoke check confirmed rendering, disabled state, and input
    binding. An invalid-prop probe confirmed TypeScript rejects bad `variant`
    and `size` values. The fixture was removed after verification; Phase 4
    replaces it with permanent CLI fixture tests.
12. **Deferred work.** `registry.json` metadata (Phase 4), Textarea, Spinner,
    Checkbox, Switch, and root ESLint coverage for registry source.

## Consequences

- Documents in `docs/architecture/component-conventions.md` define the pattern
  for later components.
- The docs app must keep the `#registry` alias, tsconfig path, and `@source`
  rule when moving files.
- The root package now has `svelte` and `tailwind-variants` dev dependencies
  solely to support canonical source resolution in local development.
- Registry source is formatted and type-checked. It is not yet linted by
  ESLint because the current flat config is rooted in `apps/docs`.
