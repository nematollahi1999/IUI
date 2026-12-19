# Component Conventions

Status: Phase 3 conventions, extended in Phase 5 for UI SDK-backed Tier 2
components. Applies to all components in `registry/components/` unless a
decision says otherwise.

## Canonical source and layout

Component source lives under `registry/components/<name>/`. The docs app
imports it through the `#registry` alias. Do not copy component files into
`apps/docs`.

Simple component with variants:

```text
registry/components/button/
  button.svelte
  button.variants.ts
  index.ts
```

Simple component without visual variants:

```text
registry/components/input/
  input.svelte
  index.ts
```

UI SDK-backed component (Tier 2):

```text
registry/components/tabs/
  tabs-parts.ts        # createParts(corePrimitive, tags)
  tabs.svelte          # styled wrapper parts
  tabs-list.svelte
  tabs-tab.svelte
  tabs-panel.svelte
  index.ts
```

Rules:

- Use kebab-case file and folder names. Use PascalCase for exported component
  names.
- Use fewer files when that is clearer. Add `*.variants.ts` only when the
  component has meaningful variant choices.
- Registry metadata lives in the single manifest `registry/registry.json`.
  Component folders do not have their own `registry.json`. See
  `docs/architecture/registry-format.md`. Update the manifest when files change.
- Shared copied utilities such as a custom `cn` are not created yet.
  Components import `tv`, `cn`, and `VariantProps` directly from
  `tailwind-variants`.
- Use extensionless relative imports inside a component folder, for example
  `./button.variants`. This keeps copied source valid in consumer TypeScript
  configs that do not enable `allowImportingTsExtensions`. Avoid hardcoded
  aliases such as `@/` or `$lib` in registry source.
- `index.ts` exports the component as a named export, plus its variant
  function and related types when they exist.

## Svelte 5 API rules

- Use `$props()` with explicit prop types.
- Type native props by omitting `class` from the Svelte element attributes:

```ts
type Props = Omit<HTMLButtonAttributes, 'class'> & {
	variant?: ButtonVariant;
	size?: ButtonSize;
	class?: ClassValue;
	children?: Snippet;
};
```

- Import `Snippet` from `svelte`; import element attribute types and
  `ClassValue` from `svelte/elements`.
- Forward native attributes and event props with `...rest`.
- Use `children?: Snippet` and `{@render children?.()}` for content.
- Use `$bindable()` only when a consumer binding is expected. Input supports
  `bind:value`; Dialog and Popover support `bind:open`; Tabs supports
  `bind:value`; Dropdown Menu supports `bind:open`; Select supports `bind:value`
  and `bind:open`.
- Do not use `$effect` to mirror state. Use `$derived` when a value is derived.
- Do not access browser globals at module scope.
- Use current event props (`onclick`, `oninput`, and so on).
- Native attributes not listed in props pass through in `rest`.
- Do not pass `className`. Use Svelte's `class` prop.

## Variant conventions

Variant recipes use `tailwind-variants`:

```ts
export const buttonVariants = tv({
	base: '...',
	variants: {
		variant: { primary: '...', secondary: '...' },
		size: { sm: '...', md: '...' }
	},
	defaultVariants: { variant: 'primary', size: 'md' }
});
```

- Use `variant` for visual intent.
- Use `size` for dimensions or density.
- Use `radius` only where shape is a meaningful consumer choice.
- Use separate boolean or native props for interaction state (`disabled`,
  `loading`) instead of variants. Button uses native `disabled`.
- Define `defaultVariants` when the component has more than one variant.
- Use `compoundVariants` only for meaningful combinations that simple classes
  cannot express. Test every compound variant that you add. No current
  component uses compound variants.
- Export `VariantProps`-derived types from the `.variants.ts` file:

```ts
export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
export type ButtonVariant = NonNullable<ButtonVariantProps['variant']>;
export type ButtonSize = NonNullable<ButtonVariantProps['size']>;
```

- Public component props must infer these types. `svelte-check` must reject
  invalid values such as `variant="not-a-variant"` or `size="huge"`.

### `class` merging

Accept `class?: ClassValue` for consistency with Svelte element attributes.
Normalize it with `cn(className)` from `tailwind-variants`, then pass the string
to the `tv` recipe:

```ts
buttonVariants({ variant, size, class: cn(className) });
```

For components without a recipe, merge base classes with `cn(base, className)`.
Consumer classes win on Tailwind conflicts. Keep all class strings static so
Tailwind can detect them. Do not build class names with string interpolation of
fragment names.

## Styling rules

Follow `docs/architecture/styling-and-tokens.md`.

- Use semantic token utilities (`bg-primary`, `text-primary-foreground`,
  `border-input`, `ring-ring`, `bg-surface`, and so on). Do not hardcode theme
  colors in components.
- Use control height tokens: `h-[var(--ui-control-sm)]`,
  `h-[var(--ui-control-md)]`, `h-[var(--ui-control-lg)]`.
- Use the focus convention:
  `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`.
- Disabled controls use `disabled:cursor-not-allowed` and
  `disabled:opacity-[var(--ui-disabled-opacity)]`.
- Input invalid state uses the native `aria-invalid="true"` attribute with
  `aria-[invalid=true]:border-destructive` and
  `aria-[invalid=true]:focus-visible:outline-destructive`.
- Use logical utilities for RTL. Tier 2 components use logical spacing such
  as `ms-auto`, `ps-*`, and `pe-*`.
- Respect reduced motion through `globals.css`; components use short color
  transitions and token-duration popup motion only.
- UI SDK-backed parts style UI SDK state attributes with Tailwind data
  variants, for example `data-[selected]:bg-surface`,
  `data-[highlighted]:bg-muted`, `data-[disabled]:pointer-events-none`,
  `data-[destructive]:text-destructive`, `data-[side=bottom]`, and
  `data-[state=open]`. Use `group-data-[state=open]:...` on triggers when
  needed.
- Dialog and Popover backdrops use `bg-overlay`. Do not hardcode a black
  overlay color.

## Accessibility and semantics

- Prefer native HTML elements: Button uses `<button>`, Input uses `<input>`,
  Textarea uses `<textarea>`, Checkbox uses a native `<input type="checkbox">`,
  Label uses `<label>`, Badge uses `<span>`, and Separator uses a `<div>` with
  separator semantics. Switch is a `<button type="button" role="switch">`
  because HTML has no native switch element. Spinner is a `<span role="status">`.
- Button defaults to `type="button"` to prevent accidental form submission.
  Pass `type="submit"` or `type="reset"` when needed. All other native button
  attributes pass through.
- Input forwards native attributes and supports `aria-invalid` and
  `aria-describedby`. Consumers connect error text to the input with
  `aria-describedby`.
- Label uses native `for` and wrapping behavior. Do not replace native labels
  with click handlers.
- Separator uses `role="separator"` and `aria-orientation` by default. Set
  `decorative` to render `role="none"` and omit `aria-orientation` for visual
  dividers only.
- Do not use UI SDK for Tier 1 primitives. Native elements and Svelte cover
  their behavior.
- Use UI SDK only for Tier 2 behavior. Each UI SDK component has a
  `*-parts.ts` using `createParts`, then styled wrapper Svelte components.
  Do not copy UI SDK's ready-made styled components or its unstyled adapter.
  Keep wrapper APIs small and scoped to what the registry documents.
- Wrappers forward native attributes with `...rest`, merge `class`, and pass
  the generated part's `children`/`render` snippets correctly. Do not name a
  custom snippet `children` if it calls a `children` prop; rename the prop to
  avoid recursion.
- Add an internal context module only when sibling parts need shared data, as
  with Dropdown Menu group labels. No public context API yet.
- Icon-only buttons need an `aria-label` from the consumer. Icons inside
  buttons should be decorative (`aria-hidden="true"`) unless they carry
  meaning.

## Current components

| Component     | File                                 | Variants / state                                                                                                                                                                                                    |
| ------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button        | `registry/components/button/`        | `variant`: primary (default), secondary, outline, ghost, destructive. `size`: sm, md (default), lg, icon. Native `disabled`, `type`, and all button attributes.                                                     |
| Input         | `registry/components/input/`         | No visual variants. Native `disabled`, `aria-invalid`, focus-visible, file styles, `bind:value`.                                                                                                                    |
| Label         | `registry/components/label/`         | No visual variants. Native `for` and wrapping label behavior.                                                                                                                                                       |
| Badge         | `registry/components/badge/`         | `variant`: secondary (default), primary, outline, destructive.                                                                                                                                                      |
| Separator     | `registry/components/separator/`     | `orientation`: horizontal (default), vertical. `decorative?: boolean`.                                                                                                                                              |
| Textarea      | `registry/components/textarea/`      | No visual variants. Native `disabled`, `aria-invalid`, focus-visible, `rows` (default 3), `bind:value`.                                                                                                             |
| Spinner       | `registry/components/spinner/`       | `size`: sm, md (default), lg. `label` defaults to `Loading`. `role="status"`, decorative SVG, reduced-motion safe.                                                                                                  |
| Checkbox      | `registry/components/checkbox/`      | No visual variants. Native checkbox with `bind:checked` and `bind:indeterminate`. `class` applies to the wrapper span.                                                                                              |
| Switch        | `registry/components/switch/`        | No visual variants. Native button with `role="switch"`, `bind:checked`, `aria-checked`, and consumer `onclick`.                                                                                                     |
| Dialog        | `registry/components/dialog/`        | `bind:open`, modal and dismissible options, backdrop, content, header/footer, title, description, close. Reuses `buttonVariants` for trigger and close.                                                             |
| Popover       | `registry/components/popover/`       | `bind:open`, placement options, arrow, title, description, close. Reuses `buttonVariants` for trigger and close.                                                                                                    |
| Tabs          | `registry/components/tabs/`          | `bind:value`, orientation, activation mode, loop, disabled tabs, panels.                                                                                                                                            |
| Dropdown Menu | `registry/components/dropdown-menu/` | `bind:open`, trigger, content, item (disabled, destructive), group, group label, separator, shortcut. Backed by the `menu` primitive.                                                                               |
| Select        | `registry/components/select/`        | Single value only. `bind:value`, `bind:open`, label, trigger, value, content, item, group, group label, separator, hidden form input.                                                                               |
| Tooltip       | `registry/components/tooltip/`       | `bind:open`, placement options, trigger, content, arrow, shortcut. Reuses `buttonVariants` for the trigger.                                                                                                         |
| Accordion     | `registry/components/accordion/`     | `bind:value`, multiple, collapsible, disabled, item, header, trigger, panel.                                                                                                                                        |
| Combobox      | `registry/components/combobox/`      | Single value only. `bind:value`, `bind:query`, `bind:open`, label, input, trigger, clear, content, empty, list, item, item indicator, group, group label, separator. Reuses `buttonVariants` for trigger and clear. |

## Docs and examples

- `apps/docs/vite.config.ts` defines `#registry` as an alias to the repository
  `registry/` folder.
- `apps/docs/tsconfig.json` maps `#registry/*` to `../../registry/*` and
  includes `../../registry` so `svelte-check` checks canonical source.
- `apps/docs/src/app.css` imports `@ui-sdk/core/layer.css` before Tailwind
  and uses `@source '../../../registry'` so Tailwind scans canonical component
  classes.
- `apps/docs/vite.config.ts` sets `ssr: { noExternal: ['@ui-sdk/svelte'] }` so
  SSR processes the UI SDK `.svelte` files.
- Design notes for Tier 2 components live in `docs/components/<name>.md`.
  Keep those notes aligned with the canonical source instead of copying
  component code into docs.
- Live examples are in `apps/docs/src/routes/components/+page.svelte`.
- The docs app imports components from `#registry/components/<name>/index.ts`.
  Do not add component source to `apps/docs/src/lib/components/ui`.
- Storybook stories live in `apps/storybook/src/stories/*.stories.svelte` and
  import canonical source through `#registry`. The Storybook app has its own
  Vite config, Tailwind CSS entry (including `layer.css`), and tsconfig.
  Update the matching story when a component changes.

## Local module resolution

Registry files are outside a package folder, so pnpm strict resolution does not
find `svelte`, `tailwind-variants`, `@ui-sdk/core`, or `@ui-sdk/svelte` from
the repository root unless they are installed there. The root workspace
package lists all four as dev dependencies for local type checking, linting
helpers, and docs compilation; UI SDK packages are pinned exact to
`0.1.0-beta.25`. Copied components declare their runtime npm dependencies in
`registry/registry.json`; the CLI installs them and pins the UI SDK packages.

## Tests

- Variant recipe tests live in
  `apps/docs/src/lib/registry/components.spec.ts`. Test defaults, each variant,
  class override merging, and inferred types.
- Storybook is the isolated component workbench (`pnpm storybook`). Use it to
  inspect controls, generated Docs, accessibility checks, and light/dark
  themes without the docs app.
- Browser tests live next to the route, for example
  `apps/docs/src/routes/components/components.e2e.ts`. Check rendered variants,
  sizes, disabled states, focus-visible outlines, invalid borders, label
  association, binding, separator semantics, dark theme behavior, and Tier 2
  roles, keyboard behavior, focus movement, dismissal, and focus return.
- `apps/docs/src/lib/registry/components.spec.ts` covers variant recipes;
  Tier 2 behavior is covered by browser tests because it depends on popup,
  focus, and top-layer APIs. Storybook stories are also checked manually in a
  browser during development.
- `svelte-check` covers canonical source and docs examples.
- `packages/cli/tests/fixture-check.spec.ts` installs all seventeen components
  and styles into a temporary consumer fixture, checks pinned UI SDK versions
  and registry dependencies, and runs `svelte-check` with 0 errors. It does not
  yet build or browser-test the consumer fixture.
- ESLint currently runs only in `apps/docs`. Registry source is checked by
  Prettier, `svelte-check`, Vitest, and Playwright, but not by ESLint yet. A
  root ESLint setup is a later hardening task.

## Deferred

- UI SDK optional features: tab indicator/icons, menu checkbox/radio items and
  submenus, select multiple/search/clear/indicators/icons, combobox multiple
  selection/chips/async/create/value display, tooltip controllers.
- Shared registry utilities (only if a real need appears).
- Element ref forwarding (`bind:this` or `ref` props) until a component needs
  it.
- A browser build test for a clean consumer project (Phase 7 hardening).
