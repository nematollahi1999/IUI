# Status

Plan: [ROADMAP.md](ROADMAP.md).

56 of 56 UI SDK components (`0.1.0-beta.26`) and 5 of our own, styled with the
[IUI design](docs/design.md). All 383 exported parts appear in at least one
demo or wrapper; `pnpm check` fails if one is missing. Not published.

## What is checked

- Storybook's Catalog shows every basic demo at once.
- Every demo loads without console errors, has no serious axe violations in its
  first state, and does not overflow a 360 px screen, left-to-right or
  right-to-left.
- Behavior tests only for dialog, select and the dark theme.
- Tree and stepper skip axe's `label-content-name-mismatch`, which misfires on them.

## Known gaps

- Dark, right-to-left and compact were looked at on the catalog and a few popups,
  not on every component with its popups open.
- Many variant demos still use Lucide icons instead of `<Icon>`.
- Green and red buttons and badges have text contrast below 4.5:1, as the Figma
  design has them (values in `docs/design.md`). The browser tests cannot measure
  text on gradients, so they do not flag it.
- On a right-to-left page, date and time segments run right to left, also for a
  left-to-right locale.
- `components.css` comes from the design and is one file, so `iui add` installs
  the styles of every component.
- Switzer's license has to be checked before the font is bundled.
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
- The CLI is not published: it has no final package name yet.

## Components

<!-- table -->

| Component         | Behavior from | Files IUI adds                                                                   |
| ----------------- | ------------- | -------------------------------------------------------------------------------- |
| accordion         | UI SDK        | `accordion-trigger.svelte`                                                       |
| alert-dialog      | UI SDK        | `alert-dialog-content.svelte`                                                    |
| autocomplete      | UI SDK        | -                                                                                |
| avatar            | UI SDK        | -                                                                                |
| badge             | IUI           | `badge.svelte`                                                                   |
| button            | UI SDK        | `button.svelte`                                                                  |
| calendar          | UI SDK        | `calendar-month.svelte`                                                          |
| card              | IUI           | `card.svelte`                                                                    |
| carousel          | UI SDK        | -                                                                                |
| checkbox          | UI SDK        | `checkbox.svelte`                                                                |
| collapsible       | UI SDK        | `collapsible-trigger.svelte`                                                     |
| color-picker      | UI SDK        | -                                                                                |
| combobox          | UI SDK        | `combobox-chip.svelte`, `combobox-item.svelte`                                   |
| command           | UI SDK        | -                                                                                |
| date-input        | UI SDK        | -                                                                                |
| date-picker       | UI SDK        | `calendar-month.svelte`                                                          |
| dialog            | UI SDK        | `dialog-content.svelte`                                                          |
| drawer            | UI SDK        | `drawer-content.svelte`                                                          |
| field             | UI SDK        | -                                                                                |
| file-input        | UI SDK        | -                                                                                |
| hover-card        | UI SDK        | -                                                                                |
| icon              | IUI           | `icon.svelte`                                                                    |
| image-cropper     | UI SDK        | -                                                                                |
| input             | UI SDK        | -                                                                                |
| label             | UI SDK        | -                                                                                |
| listbox           | UI SDK        | `listbox-item.svelte`                                                            |
| menu              | UI SDK        | `menu-checkbox-item.svelte`, `menu-radio-item.svelte`, `menu-sub-trigger.svelte` |
| menubar           | UI SDK        | -                                                                                |
| meter             | UI SDK        | `meter.svelte`                                                                   |
| navigation-menu   | UI SDK        | -                                                                                |
| number-input      | UI SDK        | `number-stepper.svelte`                                                          |
| otp-input         | UI SDK        | -                                                                                |
| pagination        | UI SDK        | -                                                                                |
| password-input    | UI SDK        | `password-field.svelte`                                                          |
| popover           | UI SDK        | -                                                                                |
| preferences       | UI SDK        | -                                                                                |
| progress          | UI SDK        | `progress.svelte`                                                                |
| radio             | UI SDK        | `radio.svelte`                                                                   |
| rating            | UI SDK        | -                                                                                |
| resizable         | UI SDK        | -                                                                                |
| scroll-area       | UI SDK        | `scroll-area.svelte`                                                             |
| segmented-control | UI SDK        | -                                                                                |
| select            | UI SDK        | `select-item.svelte`, `select-trigger.svelte`                                    |
| separator         | UI SDK        | -                                                                                |
| slider            | UI SDK        | -                                                                                |
| spinner           | IUI           | `spinner.svelte`                                                                 |
| stepper           | UI SDK        | -                                                                                |
| switch            | UI SDK        | `switch.svelte`                                                                  |
| table             | IUI           | `table.svelte`                                                                   |
| tabs              | UI SDK        | -                                                                                |
| textarea          | UI SDK        | -                                                                                |
| time-input        | UI SDK        | -                                                                                |
| timeline          | UI SDK        | -                                                                                |
| toast             | UI SDK        | `toaster.svelte`                                                                 |
| toggle            | UI SDK        | -                                                                                |
| token-input       | UI SDK        | -                                                                                |
| toolbar           | UI SDK        | -                                                                                |
| tooltip           | UI SDK        | -                                                                                |
| tree              | UI SDK        | -                                                                                |
| trigger-menu      | UI SDK        | -                                                                                |
| waterfall         | UI SDK        | -                                                                                |

<!-- /table -->
