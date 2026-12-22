# Status

Plan: [ROADMAP.md](ROADMAP.md).

56 of 56 UI SDK components (`0.1.0-beta.26`), and all 383 exported parts appear
in at least one Storybook story. `pnpm check` fails if one is missing. Not
published.

## What is checked

- Every demo loads without console errors, has no serious axe violations in its
  first state, and does not overflow a 360 px screen, left-to-right or
  right-to-left.
- Behavior tests only for dialog, select and the dark theme.

## Known gaps

- The look is UI SDK's default theme, not an IUI design.
- A menu, popover or select that has an arrow and no inner list does not scroll
  when its content is taller than the screen.
- The part check reads the demo source. It does not prove that a part renders or
  behaves correctly.
- The docs site and browser tests cover only each component's basic demo, not
  its variant stories.
- Most demos are adapted from UI SDK's documentation. Not every option of every
  component has a story.
- No keyboard or form tests for most components. No screen reader, Firefox or
  WebKit testing.
- No license; the CLI cannot be published yet.

## Components

<!-- table -->

| Component         | Styles      |
| ----------------- | ----------- |
| accordion         | own file    |
| alert-dialog      | shared only |
| autocomplete      | own file    |
| avatar            | own file    |
| button            | shared only |
| calendar          | own file    |
| carousel          | own file    |
| checkbox          | own file    |
| collapsible       | own file    |
| color-picker      | own file    |
| combobox          | own file    |
| command           | own file    |
| date-input        | shared only |
| date-picker       | own file    |
| dialog            | own file    |
| drawer            | own file    |
| field             | own file    |
| file-input        | own file    |
| hover-card        | shared only |
| image-cropper     | own file    |
| input             | own file    |
| label             | shared only |
| listbox           | own file    |
| menu              | own file    |
| menubar           | own file    |
| meter             | shared only |
| navigation-menu   | own file    |
| number-input      | own file    |
| otp-input         | own file    |
| pagination        | own file    |
| password-input    | own file    |
| popover           | own file    |
| preferences       | shared only |
| progress          | own file    |
| radio             | own file    |
| rating            | own file    |
| resizable         | own file    |
| scroll-area       | own file    |
| segmented-control | own file    |
| select            | own file    |
| separator         | own file    |
| slider            | own file    |
| stepper           | own file    |
| switch            | own file    |
| tabs              | own file    |
| textarea          | shared only |
| time-input        | shared only |
| timeline          | own file    |
| toast             | own file    |
| toggle            | own file    |
| token-input       | own file    |
| toolbar           | own file    |
| tooltip           | own file    |
| tree              | own file    |
| trigger-menu      | own file    |
| waterfall         | own file    |

<!-- /table -->
