# Combobox

## Purpose

Search a list of options and choose one value. Typing filters the list, arrow
keys move the highlight while focus stays in the input, and Enter selects the
highlighted option.

## Parts and anatomy

```text
Combobox                root; holds query, value, and open state
├── ComboboxLabel       label linked to the input
├── ComboboxInput       text input that filters the list
├── ComboboxTrigger     optional button that opens and closes the list
├── ComboboxClear       optional button that clears the selection and query
└── ComboboxContent     positioned listbox panel
    ├── ComboboxEmpty   message shown while no option matches
    └── ComboboxList
        ├── ComboboxGroup
        │   ├── ComboboxGroupLabel
        │   └── ComboboxItem
        │       └── ComboboxItemIndicator
        └── ComboboxSeparator
```

Install with `@YOUR_SCOPE/cli add combobox`. The item also installs `button`
because `ComboboxTrigger` and `ComboboxClear` reuse its variant recipe. Add
`@import '@ui-sdk/core/layer.css';` at the top of the consumer CSS entry.

## Public API

- `Combobox`: `bind:value` (single string value or `null`), `bind:query`,
  `bind:open`, `defaultValue`, `defaultQuery`, `defaultOpen`, `filter`,
  `autoHighlight`, `allowCustomValue`, `itemToValue`, `itemToLabel`,
  `isItemEqualToValue`, `disabled`, `readOnly`, `required`, `controller`, and
  the other UI SDK combobox options. Only single selection is exposed.
- `ComboboxLabel`: native label linked to the input.
- `ComboboxInput`: native input attributes; styles open, focus, invalid, and
  disabled states.
- `ComboboxTrigger`: optional button; rendered out of the tab order while the
  input is visible.
- `ComboboxClear`: optional clear button; shown while there is a value or
  query, or always with `keepMounted`.
- `ComboboxContent`: placement options `side`, `align`, `sideOffset`,
  `alignOffset`, `collisionPadding`, `arrowPadding`, `container`.
- `ComboboxEmpty`: shown while no option matches; optional `children` snippet
  receives the UI SDK empty state. Falls back to "No results found."
- `ComboboxList`, `ComboboxGroup`, `ComboboxGroupLabel`, `ComboboxSeparator`:
  list structure parts.
- `ComboboxItem`: required `value`, optional `label`, `keywords`, `disabled`,
  `index`.
- `ComboboxItemIndicator`: check mark shown while its item is selected;
  `keepMounted` keeps it in the page, hidden.

Every part accepts `class` and forwards native attributes.

## State model

The combobox primitive owns the query text, highlighted option, open state,
and selected value. Use `bind:value` for the selected value, `bind:query` for
the input text, and `bind:open` for the list. Closing without choosing restores
the selected item's label. `autoHighlight` highlights the first match while
typing so Enter can choose it, and `loop` controls whether arrow keys wrap.
`onValueChange` receives the new value and the reason and can cancel the
change.

## UI SDK behaviors used

`@ui-sdk/core/combobox` through `createParts` in `combobox-parts.ts` for the
root, label, input, content, list, item, group, group label, and separator.
`ComboboxTrigger`, `ComboboxClear`, `ComboboxEmpty`, and
`ComboboxItemIndicator` wrap the UI SDK feature parts from
`@ui-sdk/core/renderer` and register them with `instance.use(...)`.
`combobox-context.ts` shares the item key from `ComboboxItem` to
`ComboboxItemIndicator`, as the UI SDK item component does. The primitive
provides filtering, top-layer placement, highlight movement, keyboard
navigation, empty state, and value selection.

## Keyboard interaction

- Typing in the input filters the options and opens the list.
- Down Arrow and Up Arrow move the highlight, skipping disabled options.
- Enter chooses the highlighted option.
- Escape closes the list and restores the selected label.
- Tab leaves the combobox.

## Accessibility pattern

Follows the WAI-ARIA combobox pattern. The input has `role="combobox"`, the
list has `role="listbox"`, and options have `role="option"` with
`aria-selected` and `aria-disabled`. Focus stays in the input while the
highlight moves. Labels link to the input, and empty messages are announced
when they appear.

## Styling

The input matches Input height, border, background, focus, invalid, and
disabled states. The panel uses `bg-surface`, `border-border`, `shadow-md`,
`min-w-[var(--anchor-width)]`, and `max-h-[var(--available-height)]` with
internal scrolling. Options use `data-highlighted`, `data-selected`, and
`data-disabled`. Trigger and clear use icon button styles from Button.

## Tests

- Browser test in `apps/docs/src/routes/components/components.e2e.ts` checks
  the initial input label, opening the list, filtering options by typing,
  removing non-matching options, ArrowDown plus Enter selection, the bound
  value, the input label update, and list closing.
- Storybook story: `apps/storybook/src/stories/combobox.stories.svelte`.
- CLI fixture test installs the component and type-checks it with the pinned
  UI SDK packages.

## Known limitations

- Only single selection is exposed. Multiple values, chips, async results,
  create option, custom item text highlighting, value display, arrow, status,
  and select-all parts are not wrapped yet.
- Form submission through `name` is not wired: the root does not render the
  UI SDK hidden textarea. Select covers form submission for single choices.
