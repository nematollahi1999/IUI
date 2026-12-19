# Tabs

## Purpose

Switch between related panels in one space. One tab is selected at a time,
and arrow keys move between tabs.

## Parts and anatomy

```text
Tabs                   root; holds the selected value
├── TabsList           role="tablist"
│   └── TabsTab        one per value; disabled tabs are skipped
└── TabsPanel          one per value, shown only when selected
```

Install with `@YOUR_SCOPE/cli add tabs`. This item has no registry
dependencies.

## Public API

- `Tabs`: `bind:value`, `defaultValue`, `orientation` (`horizontal` or
  `vertical`), `activation` (`automatic` or `manual`), `loop`,
  `hiddenUntilFound`, `controller`, `onValueChange`. Renders a `div`.
- `TabsList`: native div attributes; give it an accessible name with
  `aria-label` or `aria-labelledby`.
- `TabsTab`: required `value`, optional `disabled`, native button attributes.
- `TabsPanel`: required `value`, optional `keepMounted` and
  `hiddenUntilFound`, native div attributes.

Every part accepts `class` and forwards native attributes.

## State model

The tabs primitive owns the selected value and the active direction. Use
`bind:value` to control it, or `defaultValue` to set the initial tab. Without
either, the first enabled tab is selected. `onValueChange` receives the new
value and the reason, and can cancel with `details.cancel()`.

## UI SDK behaviors used

`@ui-sdk/core/tabs` through `createParts` in `tabs-parts.ts`. The primitive
provides ARIA tab roles and relationships, roving tab stop, arrow-key
navigation, automatic or manual activation, disabled-tab skipping, loop
handling, and optional find-in-page panel support.

## Keyboard interaction

- Left and Right Arrow move between tabs when horizontal.
- Up and Down Arrow move between tabs when vertical.
- Home and End move to the first and last enabled tab.
- Enter or Space selects the focused tab in manual activation mode.
- Automatic activation selects a tab as soon as it receives focus.

## Accessibility pattern

Follows the WAI-ARIA tabs pattern: `tablist`, `tab`, and `tabpanel` roles,
`aria-selected` on tabs, `aria-controls` and `aria-labelledby` relationships,
and only the selected tab in the tab order. Disabled tabs expose
`aria-disabled="true"` and are skipped.

## Styling

The root lays out a column with a gap; use `class` to change layout for
vertical tabs. `TabsList` is a pill-style muted container. Tabs use muted
text by default and surface background with `shadow-xs` when selected.
`TabsPanel` is plain content with a focus outline. Styling uses
`data-selected`, `data-disabled`, and `data-orientation` attributes from the
UI SDK part.

## Tests

- Browser test in `apps/docs/src/routes/components/components.e2e.ts` checks
  initial selection, ArrowRight selection and focus, panel switching,
  disabled-tab skipping, and ArrowLeft returning to the first tab.
- Storybook story: `apps/storybook/src/stories/tabs.stories.svelte`, with
  horizontal and vertical layouts.
- CLI fixture test installs and type-checks the component.

## Known limitations

- The animated indicator part (`TabsIndicator`) and icon part are not exposed
  as registry components yet.
- Panels before the list need `defaultValue` or `bind:value` for correct
  server rendering, as documented by UI SDK.
