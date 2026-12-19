# Tooltip

## Purpose

Name a control or add a short hint on hover and keyboard focus. The tooltip
positions itself against its trigger, stays open while the pointer moves onto
it, and closes with Escape or when focus leaves the trigger.

## Parts and anatomy

```text
Tooltip                  root; holds open state and options
├── TooltipTrigger       button that opens the tooltip
└── TooltipContent       positioned panel with role="tooltip"
    ├── TooltipArrow     optional arrow pointing at the trigger
    └── TooltipShortcut  optional keyboard shortcut hint
```

Install with `@YOUR_SCOPE/cli add tooltip`. The item also installs `button`
for the trigger style.

## Public API

- `Tooltip`: `bind:open`, `defaultOpen`, `delay`, `closeDelay`, `disabled`,
  `toggleable`, `closeOnPress`, `type`, `shortcut`, `controller`, `container`,
  `onOpenChange`, `onOpenChangeComplete`, `onPayloadChange`, and the other UI
  SDK tooltip options.
- `TooltipTrigger`: native button attributes, `payload`, `controller`.
  Renders an outline button by default.
- `TooltipContent`: placement options `side`, `align`, `sideOffset`,
  `alignOffset`, `collisionPadding`, `arrowPadding`, `anchor`, `container`.
- `TooltipArrow`: optional arrow part.
- `TooltipShortcut`: shows the tooltip's `shortcut` formatted for the
  platform, such as `⌘K` or `Ctrl+K`. Accepts its own `shortcut` prop.

Every part accepts `class` and forwards native attributes.

## State model

The tooltip primitive owns open state, grouping, and placement. Most tooltips
are uncontrolled. Use `bind:open` to control one, and `onOpenChange` to watch
or cancel changes. `shortcut` is a hint only; register the key handler with
`registerShortcut` or on the trigger's own component.

## UI SDK behaviors used

`@ui-sdk/core/tooltip` through `createParts` in `tooltip-parts.ts` for the
root, trigger, and content. `TooltipArrow` and `TooltipShortcut` wrap the
`tooltipArrow` and `tooltipShortcut` feature parts from `@ui-sdk/core/renderer`
and register them with `instance.use(...)`, the same way the UI SDK component
does. The primitive provides hover and focus opening, delay and grouping,
top-layer placement with flipping and collision handling, outside-press and
Escape dismissal, and the label or description relationship on the trigger.

## Keyboard interaction

- Tab moves focus to the trigger and opens the tooltip.
- Escape closes the tooltip and leaves focus on the trigger.
- Enter or Space presses the trigger and closes the tooltip.
- Focus leaving the trigger closes the tooltip.

## Accessibility pattern

Follows the WAI-ARIA tooltip pattern. Content has `role="tooltip"`, stays in
the page while closed, and names or describes its trigger. Keep tooltip
content to plain text. Use Popover for interactive content.

## Styling

The content uses `bg-surface`, `border-border`, `shadow-md`, and
`text-surface-foreground` with small text and a viewport cap. It scales from
`--transform-origin` with token-duration motion and skips motion when
`data-instant` is present. Tooltip content is hidden while closed through the
UI SDK `hidden` attribute; the required `layer.css` import enforces this.

## Tests

- Browser test in `apps/docs/src/routes/components/components.e2e.ts` checks
  keyboard focus opening, the tooltip role, Escape close with focus kept on the
  trigger, the next trigger opening from Tab, and shortcut text.
- Storybook story: `apps/storybook/src/stories/tooltip.stories.svelte`.
- CLI fixture test installs the component and type-checks it with the pinned
  UI SDK packages.

## Known limitations

- Only base and arrow/shortcut feature parts are wrapped. Controller helpers
  are available through UI SDK props but no local helper is exported.
- A focus that is not from the keyboard does not open the tooltip. The UI SDK
  tracks input modality, so tests must use keyboard focus.
