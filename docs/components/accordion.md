# Accordion

## Purpose

Show and hide sections of content from their headings. Each heading contains a
button that opens its panel. One item is open at a time by default, or several
when `multiple` is set.

## Parts and anatomy

```text
Accordion              root; holds open items and options
└── AccordionItem      one item with a value
    ├── AccordionHeader  heading around the trigger (h3 by default)
    │   └── AccordionTrigger  button that opens the panel
    └── AccordionPanel   content shown while the item is open
```

Install with `@YOUR_SCOPE/cli add accordion`. This item has no registry
dependencies. Add `@import '@ui-sdk/core/layer.css';` at the top of the
consumer CSS entry, as for all UI SDK-backed components.

## Public API

- `Accordion`: `bind:value` (`string[]`), `defaultValue`, `multiple`,
  `collapsible`, `disabled`, `keepMounted`, `hiddenUntilFound`, `controller`,
  `onValueChange`, `onOpenChange` callbacks on items, and the other UI SDK
  accordion options.
- `AccordionItem`: required `value`, `disabled`, `onOpenChange`,
  `onOpenChangeComplete`.
- `AccordionHeader`: heading wrapper; `render` changes the heading element.
- `AccordionTrigger`: native button attributes, `disabled`.
- `AccordionPanel`: `keepMounted`, `hiddenUntilFound`.

Every part accepts `class` and forwards native attributes.

## State model

The accordion primitive owns the open items. The value is always an array of
open item values, even when only one item can be open. Use `bind:value` for
controlled use or `defaultValue` for an initial open set. `onValueChange`
receives the new list and the reason and can cancel the change. Use
`createAccordionController()` for open, close, and focus operations from
outside the accordion.

## UI SDK behaviors used

`@ui-sdk/core/accordion` through `createParts` in `accordion-parts.ts`. The
primitive provides open state, heading and panel relationships, `aria-expanded`
and `aria-controls`, hidden-panel behavior, disabled item handling, and item
value sharing between item, header, trigger, and panel. The registry wraps the
generated parts with Tailwind styling and a smaller public API.

## Keyboard interaction

- Tab moves between triggers.
- Enter or Space opens or closes the focused item's panel.
- Disabled triggers stay focusable and do not change.
- Find in page can open a hidden panel when `hiddenUntilFound` is set.

## Accessibility pattern

Follows the WAI-ARIA accordion pattern. Every item is wrapped in a heading so
screen readers can move between items by heading. The trigger is a native
button with `aria-expanded` and `aria-controls`; the panel is a region labelled
by its trigger. The header renders `h3` by default; use `render` to fit the
surrounding document outline.

## Styling

The root uses a bordered surface. Items are divided by `border-border`. The
header removes the browser margin only inside the component, and the trigger
uses logical `text-start` alignment with focus-visible outline tokens. Pointer
chevrons inside the trigger rotate when the item has `data-open`; disabled
triggers use the disabled opacity token.

## Tests

- Browser test in `apps/docs/src/routes/components/components.e2e.ts` checks
  the default open item, hidden closed panel, switching panels with Enter, and
  closing the open item with Space.
- Storybook story: `apps/storybook/src/stories/accordion.stories.svelte`.
- CLI fixture test installs the component and type-checks it with the pinned
  UI SDK packages.

## Known limitations

- No controller helper is exported; the UI SDK controller can be passed
  through the `controller` prop.
- Panel height animation variables from UI SDK are not styled; panels show and
  hide without custom animation.
