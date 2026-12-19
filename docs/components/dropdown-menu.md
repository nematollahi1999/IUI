# Dropdown Menu

## Purpose

Offer a list of actions from a trigger button. The menu supports pointer
selection, arrow-key movement, typeahead, Escape dismissal, and focus return.

## Parts and anatomy

```text
Dropdown Menu          root; holds open state and action callbacks
├── Dropdown Menu Trigger    button that opens the menu
└── Dropdown Menu Content    positioned menu panel
    ├── Dropdown Menu Group
    │   ├── Dropdown Menu Label
    │   └── Dropdown Menu Item
    ├── Dropdown Menu Separator
    └── Dropdown Menu Shortcut inside an item
```

The registry item is named `dropdown-menu`; it wraps the UI SDK `menu`
primitive. The exported Svelte component names have no spaces:
`DropdownMenu`, `DropdownMenuTrigger`, and so on.

Install with `@YOUR_SCOPE/cli add dropdown-menu`. The item also installs
`button` for the trigger styles.

## Public API

- `DropdownMenu`: `bind:open`, `defaultOpen`, `onOpenChange`, `onAction`,
  `onOpenChangeComplete`, `loop`, `dismissible`, `controller`, `container`,
  and the other UI SDK menu options.
- `DropdownMenuTrigger`: native button attributes, `disabled`, `shortcut`,
  `payload`. Renders an outline button by default.
- `DropdownMenuContent`: placement options `side`, `align`, `sideOffset`,
  `alignOffset`, `collisionPadding`, `finalFocus`, `keepMounted`, `container`.
- `DropdownMenuItem`: required `value`, plus `label`, `disabled`,
  `destructive`, `shortcut`, `closeOnSelect`, `onSelect`; native div
  attributes.
- `DropdownMenuGroup`: groups related items and provides label context.
- `DropdownMenuLabel`: must be inside `DropdownMenuGroup`; names the group for
  screen readers.
- `DropdownMenuSeparator`: horizontal separator.
- `DropdownMenuShortcut`: right-aligned shortcut hint inside an item.

Every part accepts `class` and forwards native attributes. Items accept
`render` to use another element, such as a link.

## State model

The menu primitive owns open state and highlighted item state. Use
`bind:open` to control open state. `onAction` receives the selected item's
value and optional details; returning a Promise keeps the item pending and
the menu open until it settles. `onSelect` on an item can cancel selection or
close behavior.

## UI SDK behaviors used

`@ui-sdk/core/menu` through `createParts` in `dropdown-menu-parts.ts`. The
primitive provides top-layer placement, focus management, roving focus,
arrow-key navigation, typeahead, group and separator semantics, disabled
items, and Escape or outside-press dismissal. A small context module shares
the group id with `DropdownMenuLabel` so the group is labelled correctly.

## Keyboard interaction

- Enter, Space, or ArrowDown on the trigger opens the menu.
- Up and Down Arrow move the highlight between items, skipping disabled
  items.
- Home and End move to the first and last item.
- Enter or Space activates the highlighted item and closes the menu.
- Typeahead moves to the item whose text starts with the typed characters.
- Escape closes the menu and returns focus to the trigger.

## Accessibility pattern

Follows the WAI-ARIA menu button pattern: `aria-haspopup="menu"`, expanded
state on the trigger, `role="menu"` on the content, `role="menuitem"` on
items, `aria-disabled` on disabled items, groups with `role="group"` named by
their labels, and separators with `role="separator"`. Focus returns to the
trigger after closing.

## Styling

Uses `bg-surface`, `border-border`, `shadow-md`, and rounded corners for the
panel. Items use `data-highlighted`, `data-disabled`, and `data-destructive`
for visual state. Shortcut hints use muted monospace text aligned to the end
with logical `ms-auto`.

## Tests

- Browser test in `apps/docs/src/routes/components/components.e2e.ts` checks
  opening, group naming, disabled item state, ArrowDown focus movement,
  Enter selection, Escape dismissal, and focus return.
- Storybook story:
  `apps/storybook/src/stories/dropdown-menu.stories.svelte`.
- CLI fixture test installs and type-checks the component.

## Known limitations

- Checkbox items, radio items, submenus, and context menus are not exposed yet.
- Menu items with icons need consumer markup; the built-in icon part is not
  wrapped.
