# Dialog

## Purpose

Show a focused task or form over the page. The dialog traps focus, closes on
Escape or an outside press, and returns focus to the trigger when it closes.

## Parts and anatomy

```text
Dialog                 root; holds open state and options
├── DialogTrigger      button that opens the dialog
├── DialogBackdrop     dim layer behind the content
└── DialogContent      dialog panel
    ├── DialogHeader   layout wrapper
    │   ├── DialogTitle
    │   └── DialogDescription
    └── DialogFooter   layout wrapper with DialogClose actions
```

Install with `@YOUR_SCOPE/cli add dialog`. The item also installs `button`
because DialogTrigger and DialogClose reuse its variant recipe.

## Public API

- `Dialog`: `bind:open`, `defaultOpen`, `modal`, `dismissible`,
  `onOpenChange`, `onOpenChangeComplete`, `onDismissAttempt`, `controller`,
  `container`, plus the other UI SDK dialog options. Controlled and
  uncontrolled use are both supported; `bind:open` makes it controlled.
- `DialogTrigger`: native button attributes, `disabled`, `shortcut`,
  `payload`. Renders an outline button by default.
- `DialogBackdrop`: native div attributes and `class`.
- `DialogContent`: UI SDK content options such as `initialFocus`,
  `finalFocus`, `keepMounted`, `inline`, and native div attributes.
- `DialogHeader`, `DialogFooter`: plain div wrappers.
- `DialogTitle`: level 2 heading by default; accepts `render` to change the
  element.
- `DialogDescription`: paragraph by default.
- `DialogClose`: closes the dialog. Accepts `variant` and `size` from Button
  and defaults to `variant="outline"`, `size="md"`.

Every part accepts `class` and forwards native attributes. `DialogHeader` and
`DialogFooter` accept children snippets; the UI SDK parts accept `render` and
`children` snippets from the generated part API.

## State model

The dialog primitive owns open state, focus restoration, and dismissal. With
`bind:open`, the consumer owns the open value and `onOpenChange` can cancel a
change with `details.cancel()`. Without a binding, the dialog updates its own
state unless an `onOpenChange` handler cancels the change.

## UI SDK behaviors used

`@ui-sdk/core/dialog` through `createParts` in `dialog-parts.ts`. The primitive
provides top-layer presentation, focus trapping, focus return, Escape and
outside-press dismissal, `aria-modal`, title/description naming, and body
scroll locking when modal. The registry wraps the generated parts with
Tailwind styling and a smaller public API.

## Keyboard interaction

- Enter or Space on the trigger opens the dialog.
- Tab and Shift+Tab stay inside the dialog while it is modal.
- Escape closes the topmost dialog and returns focus to its trigger.

## Accessibility pattern

Follows the WAI-ARIA modal dialog pattern. The content has `role="dialog"`,
`aria-modal="true"`, and is labelled by `DialogTitle` and described by
`DialogDescription` while it is rendered. The trigger is a native button with
`aria-haspopup="dialog"` and an expanded state where applicable.

## Styling

Uses semantic tokens only: `bg-overlay` for the backdrop, `bg-surface` and
`border-border` for the panel, `shadow-lg` for elevation, and the focus ring
token. Motion uses token durations and respects reduced motion through
`globals.css`. The backdrop fades and the panel scales from 95% on entry and
exit. Consumers can override any part with `class`.

## Tests

- `apps/docs/src/lib/registry/components.spec.ts` covers Button variants used
  by the trigger and close wrappers.
- `apps/docs/src/routes/components/components.e2e.ts` checks open state,
  `aria-modal`, accessible description, focus inside the dialog, Tab trapping,
  Escape close, and focus return.
- Storybook story: `apps/storybook/src/stories/dialog.stories.svelte`.
- CLI fixture test installs the component, the `button` dependency, and the
  pinned UI SDK packages, then type-checks the copied source.

## Known limitations

- The sheet presentation and nested-dialog viewport helpers are not exposed as
  separate registry components yet.
- The dialog renders in place in the top layer; there is no custom portal
  component.
