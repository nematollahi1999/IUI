# Select

## Purpose

Choose one value from a list of options. The select opens a positioned
listbox, supports keyboard navigation and typeahead, and submits its value
through a hidden form input.

## Parts and anatomy

```text
Select                 root; holds value, open state, and options
├── SelectLabel        visible label linked to the trigger
├── SelectTrigger      button with role="combobox"
│   └── SelectValue    shows the selected label or placeholder
└── SelectContent      positioned listbox panel
    ├── SelectGroup
    │   ├── SelectGroupLabel
    │   └── SelectItem
    └── SelectSeparator
```

Install with `@YOUR_SCOPE/cli add select`. This item has no registry
dependencies. Add `@import '@ui-sdk/core/layer.css';` at the top of the
consumer CSS entry, as for all UI SDK-backed components.

## Public API

- `Select`: `bind:value` (single value or `null`), `bind:open`,
  `defaultValue`, `placeholder`, `name`, `form`, `required`, `disabled`,
  `readOnly`, `items`, `itemToValue`, `itemToLabel`, `isItemEqualToValue`,
  `onValueChange`, `onOpenChange`, `onDismissAttempt`, `controller`, and the
  other UI SDK select options. Only single selection is exposed.
- `SelectLabel`: native div attributes; clicking it focuses the trigger.
- `SelectTrigger`: native button attributes; `aria-invalid` is styled like
  Input.
- `SelectValue`: shows the selected label or placeholder; optional `children`
  snippet receives the UI SDK value state.
- `SelectContent`: placement options `side`, `align`, `sideOffset`,
  `alignOffset`, `collisionPadding`, `arrowPadding`, `initialFocus`,
  `finalFocus`, `keepMounted`, `container`.
- `SelectItem`: required `value`, optional `label`, `disabled`, `index`.
- `SelectGroup`, `SelectGroupLabel`, `SelectSeparator`: list structure parts.

Every part accepts `class` and forwards native attributes. `Select` renders
the UI SDK form input automatically.

## State model

The select primitive owns open state, highlighted option, and the selected
value. Use `bind:value` for controlled selection, or `defaultValue` for an
uncontrolled initial value. `onValueChange` receives the new value and the
reason and can cancel the change. `bind:open` controls the listbox.

## UI SDK behaviors used

`@ui-sdk/core/select` through `createParts` in `select-parts.ts`. The
primitive provides combobox and listbox ARIA behavior, top-layer placement,
keyboard navigation, typeahead, disabled option skipping, group semantics,
scroll handling, label lookup, and hidden form input behavior.

`SelectValue` renders its own fallback text from the value state. For reliable
server-rendered labels, pass `items` or `itemToLabel` to `Select`; with only
rendered `SelectItem` parts, UI SDK resolves labels after mount.

## Keyboard interaction

- Enter, Space, or ArrowDown on the trigger opens the list.
- Up and Down Arrow move the highlight, skipping disabled options.
- Home and End move to the first and last option.
- Enter selects the highlighted option and closes the list.
- Typing characters on the trigger moves to a matching option.
- Escape closes the list and returns focus to the trigger.

## Accessibility pattern

Follows the WAI-ARIA combobox and listbox patterns: trigger role
`combobox` with `aria-expanded` and `aria-controls`, content/listbox role
`listbox`, options with `role="option"` and `aria-selected`, disabled options
with `aria-disabled`, label association through `aria-labelledby`, and group
names through `aria-labelledby`. The hidden input is `aria-hidden="true"` and
outside the tab order.

## Styling

The trigger matches Input height, border, background, focus, invalid, and
disabled states. The panel uses `bg-surface`, `border-border`, `shadow-md`,
`min-w-[var(--anchor-width)]`, and `max-h-[var(--available-height)]` with
internal scrolling. Options use `data-highlighted`, `data-selected`, and
`data-disabled` for visual state.

## Tests

- Browser test in `apps/docs/src/routes/components/components.e2e.ts` checks
  the initial value and label, combobox label and expanded state, hidden
  input value, selected and disabled options, ArrowDown plus Enter selection,
  label and form value update, focus return, and Escape close.
- Storybook story: `apps/storybook/src/stories/select.stories.svelte`.
- CLI fixture test installs and type-checks the component with the pinned UI
  SDK packages.

## Known limitations

- Multiple selection, search input filtering, clear buttons, item indicators,
  and icon parts are not exposed yet.
- `SelectValue` fallback text resolves after mount when only `SelectItem`
  children are rendered without `items` or `itemToLabel`.
