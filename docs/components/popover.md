# Popover

## Purpose

Show a small task, form, or extra details next to a trigger. The popover
positions itself against the trigger, moves focus inside, and closes on
Escape or an outside press.

## Parts and anatomy

```text
Popover                root; holds open state and options
├── PopoverTrigger     button that opens the popover
└── PopoverContent     positioned panel with role="dialog"
    ├── PopoverArrow   optional arrow pointing at the trigger
    ├── PopoverTitle   names the popover
    ├── PopoverDescription
    └── PopoverClose   closes the popover
```

Install with `@YOUR_SCOPE/cli add popover`. The item also installs `button`
for the trigger and close button styles.

## Public API

- `Popover`: `bind:open`, `defaultOpen`, `modal`, `openOnHover`, `delay`,
  `closeDelay`, `dismissible`, `onOpenChange`, `onOpenChangeComplete`,
  `onDismissAttempt`, `controller`, `container`, and the other UI SDK popover
  options.
- `PopoverTrigger`: native button attributes, `disabled`, `shortcut`,
  `payload`. Renders an outline button by default.
- `PopoverContent`: placement options `side`, `align`, `sideOffset`,
  `alignOffset`, `collisionPadding`, `arrowPadding`, `anchor`, plus
  `initialFocus`, `finalFocus`, `keepMounted`, `inline`.
- `PopoverTitle`: level 2 heading by default.
- `PopoverDescription`: paragraph by default.
- `PopoverClose`: accepts `variant` and `size` from Button and defaults to
  `variant="outline"`, `size="md"`.
- `PopoverArrow`: styled arrow part; optional.

Every part accepts `class` and forwards native attributes.

## State model

The popover primitive owns open state, placement, and dismissal. Use
`bind:open` for controlled use. `onOpenChange` receives the reason and can
cancel changes. `openOnHover` lets pointer users open it by resting on the
trigger, with `delay` and `closeDelay`; clicking still opens it for keyboard
and touch users.

## UI SDK behaviors used

`@ui-sdk/core/popover` through `createParts` in `popover-parts.ts`. The
primitive provides top-layer presentation, floating placement with flipping
and collision handling, focus movement, dismissal, arrow placement, and focus
return to the trigger.

## Keyboard interaction

- Enter or Space on the trigger opens the popover.
- Escape closes the popover and returns focus to the trigger.
- Tab moves through the popover content. With `modal` unset, focus leaving
  the popover closes it.
- Clicking the open trigger closes the popover.

## Accessibility pattern

Follows the WAI-ARIA non-modal dialog pattern by default. Content has
`role="dialog"` and is named by `PopoverTitle`; `PopoverDescription` adds
description context while rendered. The trigger is a native button with
`aria-haspopup="dialog"` and an expanded state.

## Styling

The panel uses `bg-surface`, `border-border`, `shadow-md`, `rounded-lg`, and
`text-surface-foreground`. Width defaults to `20rem` with a viewport cap. The
panel scrolls inside `--available-height` and uses `--transform-origin` for
its scale entry and exit. The arrow is a rotated bordered square.

## Tests

- Browser test in `apps/docs/src/routes/components/components.e2e.ts` checks
  focus entering the content, title and description naming, Escape close, and
  focus return.
- Storybook story: `apps/storybook/src/stories/popover.stories.svelte`,
  including placement and arrow.
- CLI fixture test installs the component and type-checks it with the pinned
  UI SDK packages.

## Known limitations

- The `presentation="sheet"` and `popover-arrow` clamp styling are left to UI
  SDK defaults; no separate viewport component is provided.
- Triggers outside the popover are possible through the UI SDK `controller`
  option, but no separate controller helper is exported.
