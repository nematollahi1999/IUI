# UI SDK Integration

Verified on 2026-12-17 against the official docs (ui-sdk.dev) and the package
types, then installed in Phase 5 as root dev dependencies pinned to
`@ui-sdk/core@0.1.0-beta.25` and `@ui-sdk/svelte@0.1.0-beta.25`.

UI SDK is a TypeScript behavior toolkit, not a design system. Use it as the
behavior engine for complex interactive widgets. Do not use it for simple
components where native HTML is enough.

## Verified packages and versions

- `@ui-sdk/core` `0.1.0-beta.25` — no dependencies, no peer dependencies.
- `@ui-sdk/svelte` `0.1.0-beta.25` — peers: `svelte >=5.33`,
  `@ui-sdk/core ^0.1.0-beta.25`; no runtime dependencies.
- Both packages are installed as exact root dev dependencies so canonical
  registry source resolves them locally. Copied components declare them as
  runtime dependencies, and the CLI pins both to `0.1.0-beta.25` when adding
  them to a consumer. Beta APIs can change.
- Import from entry subpaths, for example `@ui-sdk/svelte/dialog`,
  `@ui-sdk/svelte/select`, `@ui-sdk/svelte/popover`,
  `@ui-sdk/svelte/tabs`, `@ui-sdk/svelte/menu`, `@ui-sdk/svelte/tooltip`,
  `@ui-sdk/svelte/primitives` is not an entry — the adapter entry is
  `@ui-sdk/svelte/primitive`.

## Verified Svelte installation approach

```bash
npm install @ui-sdk/svelte @ui-sdk/core
```

Import each component from its own entry:

```svelte
<script lang="ts">
	import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/svelte/dialog';
</script>
```

Components are unstyled. Styling uses our own Tailwind classes and semantic
tokens (see `styling-and-tokens.md` once created). Do not import
`@ui-sdk/core/web.css` unless we explicitly choose its default look; our
registry owns its own styles.

## Adopted Svelte integration pattern (Phase 5)

Each Tier 2 component has one `*-parts.ts` file that calls `createParts` from
`@ui-sdk/svelte/primitive` on the core primitive, then small Svelte wrapper
components that add our styling, public API, and layout helpers. This follows
rule 15: we use UI SDK as the behavior engine and build our own markup,
styling, and API. The ready-made `@ui-sdk/svelte/<component>` components are
used as reference examples, not wrapped directly.

```ts
export const { Root: DialogRoot, Content: DialogContentPart, ... } = createParts(dialog, {
	trigger: 'button',
	backdrop: 'div',
	content: 'div',
	title: 'h2',
	description: 'p',
	close: 'button'
});
```

- Wrapper components keep part props and element attributes, merge `class`
  with `cn`/`tv`, and forward the rest to the generated part.
- DropdownMenu group context: `dropdown-menu-context.ts` shares the group id
  with `DropdownMenuLabel` so the group gets `aria-labelledby`.
- SelectValue renders fallback label/placeholder text from the value state
  snippet. Do not name a snippet `children` when it must call a `children`
  prop; rename the prop (`valueChildren`) to avoid recursion.
- Root wrappers mark `open` (and Tabs `value`, Select `value`) as `$bindable()`
  and pass `bind:open` / `bind:value` to the generated root.
- Generated part types can lose required props through `ComponentProps` for
  generic parts. Use `PartProps` from `@ui-sdk/svelte/primitive` plus the
  exported prop types (`TabsTabProps`, `SelectItemProps`, `SelectOptions`, and
  so on) when a wrapper needs strict prop types.
- The `@ui-sdk/svelte/select` root options are a union over `multiple`. Our
  Select exposes single selection only and types its props with
  `SelectSharedOptions<string>` plus the single-value options.

### Implemented components and verified APIs

- Dialog: `@ui-sdk/core/dialog` slots `trigger`, `backdrop`, `content`,
  `title`, `description`, `close`; verified `aria-modal`, focus move, Escape
  close, and focus return.
- Popover: `@ui-sdk/core/popover` slots `trigger`, `content`, `title`,
  `description`, `close`, `arrow`; verified placement, focus move, Escape
  close, and focus return.
- Tabs: `@ui-sdk/core/tabs` slots `root`, `list`, `tab`, `panel`; verified
  `tablist`/`tab`/`tabpanel`, arrow keys, and disabled skipping.
- Dropdown Menu: `@ui-sdk/core/menu` slots `trigger`, `content`, `item`,
  `group`, `group-label`, `separator`, `shortcut`; verified menu roles, group
  labelling, arrow focus, Enter selection, Escape, and focus return.
- Select: `@ui-sdk/core/select` slots `label`, `trigger`, `value`, `content`,
  `item`, `group`, `group-label`, `separator`, `form-input`; verified combobox
  and listbox roles, ArrowDown/Enter selection, hidden input value, Escape,
  and focus return.

Features that add extra slots (`tab-icon`, `indicator`, menu checkbox/radio
items, select item indicators and icons) need `instance.use(feature)` on the
primitive instance. They are not wrapped yet.

## Required CSS and SSR configuration (Phase 5)

- Import `@ui-sdk/core/layer.css` first in the app's global stylesheet, before
  Tailwind CSS 4:

  ```css
  @import '@ui-sdk/core/layer.css';
  @import 'tailwindcss';
  @import './lib/styles/globals.css';
  ```

  This declares the `ui-sdk` cascade layer first so our utilities win, and
  hides server-rendered closed content before hydration. Do not import
  `@ui-sdk/core/web.css`.

- `@ui-sdk/svelte` ships `.svelte` files in `dist`. SvelteKit externalizes
  node_modules for SSR by default, and Node then fails with
  `Unknown file extension ".svelte"`. Add to the app's Vite config:

  ```ts
  ssr: {
  	noExternal: ['@ui-sdk/svelte'];
  }
  ```

  The docs app sets `ssr.noExternal`; Storybook is a client-only build and
  needs no SSR setting. The consumer fixture currently covers type-checking
  only; a browser build of a consumer fixture is a Phase 7 hardening task.

- The docs app and Storybook app import `layer.css` in `src/app.css`. The CLI
  prints a reminder when an item uses the UI SDK; it does not edit global CSS
  silently.

## Verified rendering APIs

### `createParts` — `@ui-sdk/svelte/primitive`

Turns a core primitive into Svelte components, one per slot.

```ts
import { createParts } from '@ui-sdk/svelte/primitive';
import { dialog } from '@ui-sdk/core/dialog';

const { Root, Trigger, Backdrop, Content, Title, Description, Close } = createParts(dialog, {
	trigger: 'button',
	backdrop: 'div',
	content: 'div',
	title: 'h2',
	description: 'p',
	close: 'button'
});
```

- Signature: `createParts(primitive, tags)`.
- Slot names become PascalCase: `star` -> `Star`, `tab-icon` -> `TabIcon`.
- If `root` is omitted, `Root` only shares the instance without an element.
- Generated parts accept `children` and `render` snippets and connect through
  Svelte context.

### `definePrimitive` — `@ui-sdk/core`

Defines a primitive's `name`, optional `options` and `live`/`asleep`/`sync`
controls, `state`, `api`, and `slots`.

```ts
import { definePrimitive } from '@ui-sdk/core';

const copyButton = definePrimitive({
	name: 'copy-button',
	options: { text: 'string', onCopy: 'callback' },
	state: (options) => ({ copied: false }),
	api: (context) => ({/* methods */}),
	slots: (slot) => ({
		root: slot({
			attrs: (state) => ({ type: 'button' }),
			press: ({ api }) => api.copy()
		})
	})
});
```

Slot definition fields verified in the current types/docs: `present`,
`attrs` (pure, used on server), `state`, `live`, `direct`, `selects`,
`press`, `on`, `bind`, `asleep`, `connect`, `props`, `role`, `focus`,
`keys`.

- `attrs` and slot `state` must be pure and SSR-safe. Do DOM work in `bind`
  or `asleep` only.
- `bind(el, part)` returns a cleanup function. Use `part.store.subscribe` to
  follow state.
- `options` uses kinds: `"string"`, `"number"`, `"boolean"`, `"list"`,
  `"value"`, `"callback"`, `"action"`, `"id"`, `"key"`.

### Custom parts — `@ui-sdk/svelte/primitive`

For parts that need custom Svelte logic, use `usePrimitive`, `usePart`, and
the `Part` component with `setContext`:

```svelte
<script lang="ts">
	import { usePrimitive, usePart, Part } from '@ui-sdk/svelte/primitive';
	const handle = usePrimitive(primitive, () => ({ id, ...options }));
	setContext(primitive, handle);
	const root = usePart(handle, 'root');
</script>

{#if root.present}
	<Part tag="div" part={root} {props} />
{/if}
```

- Pass options through a getter so they follow prop changes.
- Use `$props.id()` for the instance ID so SSR and hydration match.
- Use `usePart(primitive, "slot", () => ({ value }))` for child parts.
- Keep `{#if root.present}` because `Part` does not hide itself.
- `providePartAttributes(primitive, (slot, attrs) => ...)` can add classes to
  all parts below a component without wrapper components.

### Composition and rendering

- Parts nest by composition and find the root through Svelte context.
- Every part accepts `children(state)` and `render({ props, state, children })`
  snippets. `render` replaces the element; props must be spread onto it.
- Component-level event handlers run before slot handlers; calling
  `preventDefault()` in the component handler skips the built-in behavior.
- Roles, `tabindex`, ARIA relationships, state attributes, and `data-slot`
  stay owned by the part. `data-slot` is the primitive name for root and
  `name-slot` for other parts.
- `openAttrs(open)` and `checkedAttrs(checked)` from `@ui-sdk/core` produce
  `data-open`/`data-closed` and `data-checked`/`data-unchecked`/
  `data-indeterminate`.

## Verified component entries (current packages)

Both `@ui-sdk/core` and `@ui-sdk/svelte` ship entry subpaths for at least:
`dialog`, `alert-dialog`, `popover`, `tooltip`, `select`, `combobox`, `tabs`,
`menu`, `menubar`, `accordion`, `collapsible`, `checkbox`, `switch`, `radio`,
`slider`, `command`, `field`, `input`, `label`, `textarea`, `separator`,
`button`, `toggle`, `toolbar`, `calendar`, `date-picker`, `toast`, `drawer`,
`progress`, `meter`, `avatar`, `pagination`, `navigation-menu`, `resizable`,
`scroll-area`, `listbox`, `tree`, `carousel`, `segmented-control`,
`shortcuts`, `preferences`, `primitive` (Svelte), `testing` (core).

Verified part names from docs and package exports for Tier 2:

- Dialog: `Dialog`, `DialogTrigger`, `DialogBackdrop`, `DialogContent`,
  `DialogTitle`, `DialogDescription`, `DialogClose`, `DialogShortcut`,
  `createDialogController`. Optional `DialogViewport` exists in package
  exports; confirm before use. Supports `bind:open`, `modal` modes,
  `presentation`, `inline`, `controller`.
- Popover: `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverTitle`,
  `PopoverDescription`, `PopoverClose`, `PopoverArrow`, `PopoverShortcut`,
  `createPopoverController`. Supports `bind:open`, `side`, `align`,
  `sideOffset`, `anchor`, `openOnHover`, `inline`, `container`.
- Tooltip: `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipArrow`,
  `TooltipShortcut`, `createTooltipController`. Supports `delay`, `type`,
  `toggleable`, `closeOnPress`, `controller`, `anchor`.
- Accordion: `Accordion`, `AccordionItem`, `AccordionHeader`,
  `AccordionTrigger`, `AccordionPanel`, `createAccordionController`. Supports
  `bind:value`, `multiple`, `collapsible`, `disabled`, `keepMounted`,
  `hiddenUntilFound`, `controller`.
- Combobox: `Combobox`, `ComboboxLabel`, `ComboboxInput`, `ComboboxTrigger`,
  `ComboboxClear`, `ComboboxContent`, `ComboboxEmpty`, `ComboboxList`,
  `ComboboxItem`, `ComboboxItemIndicator`, `ComboboxItemText`,
  `ComboboxGroup`, `ComboboxGroupLabel`, `ComboboxSeparator`, `ComboboxValue`,
  `ComboboxValueIcon`, `ComboboxStatus`, `ComboboxCreate`, `ComboboxArrow`,
  `ComboboxChips`, `ComboboxChip`, `ComboboxChipRemove`,
  `ComboboxChipsOverflow`, `ComboboxSelectAll`, `createComboboxController`.
  Supports `bind:value`, `bind:query`, `bind:open`, `multiple`, `filter`,
  `autoHighlight`, `allowCustomValue`, `itemToValue`, `itemToLabel`,
  `isItemEqualToValue`, `status`, `controller`. Feature slots such as
  `trigger`, `clear`, `empty`, and `item-indicator` need
  `instance.use(feature)` from `@ui-sdk/core/renderer`.
- Tabs: `Tabs`, `TabsList`, `TabsTab`, `TabsPanel`, `TabsIndicator`,
  `TabsTabIcon`, `createTabsController`. Supports `orientation`,
  `activation`, `loop`, `keepMounted`, `hiddenUntilFound`, `controller`,
  `bind:value`.
- Menu: `Menu`, `MenuTrigger`, `MenuContent`, `MenuItem`,
  `MenuCheckboxItem`, `MenuRadioGroup`, `MenuRadioItem`, `MenuItemIndicator`,
  `MenuItemIcon`, `MenuGroup`, `MenuGroupLabel`, `MenuSeparator`, `MenuSub`,
  `MenuSubTrigger`, `MenuSubContent`, `MenuContextTrigger`,
  `createMenuController`. Also check `@ui-sdk/svelte/dropdown-menu` does not
  exist; the entry is `@ui-sdk/svelte/menu`. Our registry component is named
  `dropdown-menu` but wraps the UI SDK `menu` behavior.
- Select: `Select`, `SelectLabel`, `SelectTrigger`, `SelectValue`,
  `SelectContent`, `SelectItem`, `SelectItemIndicator`, `SelectItemIcon`,
  `SelectGroup`, `SelectGroupLabel`, `SelectSeparator`, `SelectList`,
  `SelectInput`, `SelectEmpty`, `SelectStatus`, `SelectSelectAll`,
  `SelectScrollUpArrow`, `SelectScrollDownArrow`, `SelectValueIcon`.
  Supports `multiple`, `required`, `name`, `placeholder`, `presentation`,
  `itemToValue`, `itemToLabel`, `isItemEqualToValue`.

Exact prop types were confirmed from the installed `.d.ts` files while
writing the Phase 5 components. Re-check them when the pinned version changes.

## SSR rules (verified)

- Parts render HTML on the server with initial ARIA state and group tab
  stops.
- Popups render in place; no portal root is needed.
- Use identical initial values on server and client.
- Generate IDs via the adapter / `$props.id()`. Do not use generated IDs for
  styling.
- Create app state inside components and share via context, not at module
  scope.
- Read browser-only values in `onMount` or event handlers.
- `attrs` and `state` slot functions must not touch `window` or `document`.

## RTL

- Set `dir="rtl"` on a container. UI SDK arrow keys and popup placement
  follow it.
- Use logical CSS properties (`padding-inline-start`, `margin-inline`,
  `inset-inline-*`).

## Styling hooks

- Style by `data-slot`, `aria-*` state, and `data-*` state attributes, or
  through our own Tailwind variants.
- Do not rely on UI SDK's unstyled markup or copy its adapter package into
  the registry. Build our own markup, API, and styles around verified
  primitives and behaviors.
- Only use ready-made UI SDK Svelte components as reference examples.

## Testing utilities (verified)

`@ui-sdk/core/testing` exports: `partAttrs`, `partState`, `partPresent`,
`setPlatform`, `checkDirection`, `checkPattern`, `checkServer`, `settle`,
`mount`. Use `checkPattern(root, pattern)` to check WAI-ARIA patterns,
`checkServer` for server output, and `checkDirection` for RTL where useful.

## Constraints for this project

- Verify every UI SDK API against the installed version before use. Never
  guess from React/Vue examples.
- Do not add `@ui-sdk/svelte` to a component that only needs
  `@ui-sdk/core` behavior, and do not add either package to simple
  components.
- Keep behavior separate from visual styling.
- Prefer native semantic elements.
- Make an isolated proof of concept before integrating an unclear API into
  a production component.
- Record exact dependency versions in each registry item's metadata.

## Skill availability

`npx skills@latest find ui-sdk` reports the official skill
`vercel-labs/ui@ui-sdk`. It was not installed in Phase 0 because installing
a skill needs owner confirmation. The verified docs and package types above
are enough to continue. Install with:

```bash
npx skills@latest add vercel-labs/ui --skill ui-sdk
```
