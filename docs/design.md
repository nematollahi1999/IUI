# IUI design system

The source of truth for the look. Tokens are in `registry/base/tokens.css`, rules in
`registry/base/components.css`.

IUI is an open source Svelte 5 component library for dashboards, built on [UI SDK](https://ui-sdk.dev). UI SDK supplies behavior and accessibility; IUI supplies the look. You copy the files into your project and own them.

## The idea: lit from above

Everything has an **edge that runs light to dark**. Controls also have a **fill that runs dark to light**. That pair is the family resemblance. Keep it on anything new.

- **2px edge (`border-edge`) only on things you click**: buttons, Select, Toggle, Checkbox, Radio, Switch, slider thumbs.
- **1px edge (`border-line`) on the rest**: text fields, cards, popups, tables, badges.
- Edge: `linear-gradient(<edge-top>, <edge-bottom>) border-box`
- Fill: `linear-gradient(<fill-top>, <fill-bottom>) padding-box`
- Hover: both fill stops mix 6% toward the family's `state` color. The edge stays.
- Pressed or open: the same mix at 12%. Gradients never flip.
- Disabled: fill and edge mix 38% into `color-bg-subtle`, text drops to 62%.
- Loading: full color, with the spinner before the label.
- Keyboard focus: a 2px ring in the button's own color, 2px away. Clicking never shows it. Fields and Select keep their gray and move to a stronger tone: `color-edge-focus-*`, with a soft halo.
- Hovering a focused or invalid field keeps its edge. A focused one deepens the halo.
- No shadows.

## Buttons and badges

These follow the Figma file "UI SDK", page "Components". Where they differ from
the rest of this page, they win. Values are the `--color-button-*` and
`--color-badge-*` tokens.

- The fill runs top to bottom and the edge is the same pair reversed. Hover, press
  and disabled each have their own pair; nothing is mixed.
- `neutral` is the dark button in both themes, `primary` is green, then
  `secondary` and `danger`. `outline` and `raised` change with the theme.
- `raised` is the white button, dark gray in the dark theme.
- A pressed Toggle (in a Toolbar too) and the open Menubar button look like
  `raised` in light and like `neutral` in dark (`color-pressed-*`).
- Outline buttons and badges draw the edge as a ring, so the page shows through.
- Button heights are 28, 30, 32 and 34px (`sm` to `xl`), text 12 to 18px, icons
  16 to 22px, padding 8px (4px when compact), radius 8.
- Badge heights are 22, 24, 26 and 28px, padding 4px, fully round.
- Both use Manrope (`--font-button`).
- `info` and `warning` badges and `ghost` and `raised` buttons are not in Figma.
- Low contrast, as designed: white on the green button is 2.5 to 3.7:1 and on the
  red one 2.4 to 3.3:1; green and red badge text is 1.7 to 2.5:1. Do not rely on
  color or small text alone there.

## Flat parts

Not everything is lit. These stay quiet:

- A picked day and a focused date or time segment are a flat tint
  (`color-selected`), with no gradient or edge. Days in a range use
  `color-selected-faint`.
- Toolbar, Menubar and the number input are see-through (`color-quiet-*`). Their
  edge is faint, below the 3:1 a field edge normally carries.
- Stepper and Timeline connectors are 1px solid lines.
- Keyboard shortcuts in menus and Command are small chips (`color-kbd-*`), like a
  badge with `radius-sm` corners.

## Big areas

Dialogs, dropdowns, drawers, toasts, cards and tables are lit at a slant (155deg).

- Fill: `color-area-top` to `color-area-bottom`, across the whole area.
- Edge: 1px, `color-area-edge-top` to `color-area-edge-bottom`. It is slightly transparent, so the page shows through.
- For a box inside an area, use `iui-inset`. Never put one area inside another.

## Seven recipes

New components pick one recipe and set four variables: `--iui-f1`, `--iui-f2`, `--iui-b1`, `--iui-b2`.

| Recipe  | Tokens                                     | Used by                                          |
| ------- | ------------------------------------------ | ------------------------------------------------ |
| Action  | `color-<family>-*`                         | Button and every trigger                         |
| Field   | `color-bg-surface`, `color-edge-control-*` | Input, Select, DateInput, Checkbox when off      |
| Area    | `color-area-*`                             | Card, Menu, Dialog, Table                        |
| Row     | `color-bg-subtle` on highlight             | Menu, Select, Tree, Listbox items                |
| Checked | `color-primary-*`                          | Checkbox, Radio, Switch, Slider, Progress        |
| Raised  | `color-raised-*`                           | Selected segment, current page, `raised` Button  |
| Well    | `color-bg-well-*`                          | Track behind Slider, Progress, Segmented Control |

## Color

- Brand green `color-brand` is `#2BAA89`. White text on it is only 2.9:1, so checked controls use `color-primary-fill-*`, the deeper green from the checkbox sketch, with the brand green in the edge. Buttons have their own greens, above.
- One `primary` action per view. `neutral` is the everyday button.
- Red, amber and blue mean danger, warning and info. Always add a word or an icon.
- Put `color-text-muted` on hints, `color-text-default` on everything else.
- Set `data-theme="dark"` on any element to theme what is inside it.

## Type

- Switzer for Latin, Vazirmatn for Persian and Arabic. The browser picks per letter.
- Default is `text-body`, 14px. Weights: 400 for text and buttons, 500 for labels and selected items, 600 for titles.
- Persian text uses `text-persian` with `lang="fa"`, and no letter spacing.
- Numbers in tables use `font-variant-numeric: tabular-nums`.

## Space, size and shape

- 4px base. `space-2` between controls, `space-4` between cards, `space-5` inside them, `space-6` inside dialogs.
- Fields are 36px. Put a field and a button side by side in `iui-field-row` and the button matches the field.
- `data-density="compact"` moves `md` buttons to 28px and fields to 30px.
- Corners step down as they nest: `radius-dialog` 14, `radius-surface` 12, `radius-popup` 10, `radius-field` 8, `radius-row` 6, `radius-sm` 5. Buttons use `radius-button` 8; other controls stay at `radius-control` 10.
- Dropdowns (menu, select, combobox) use `radius-field` with `radius-sm` rows, and sit 4px further from their trigger. A submenu does not overlap its parent.
- Toolbar items are the size of a Toggle, and the bar's corners are 4px rounder.

## Motion

`duration-fast` for hover and press, `duration-popup` for things that open. Popups fade and scale from 97%. Accordion and Collapsible panels slide open and fade. With Reduce Motion on, nothing animates.

## Right to left

Set `dir="rtl"` on the page or any container. Use logical properties (`padding-inline`, `inset-inline-start`). Arrows and chevrons that point along the text need `mirror` on `<Icon>`.

## Words

- Sentence case, no full stop on labels and buttons.
- Buttons start with a verb and name the thing: "Add server", "Terminate".
- Errors say how to fix it. Confirmations say what is lost.
- No emoji.

## Icons

Use the custom SVG set only: 20px grid, 1.75 round stroke, 16px inside controls. To add one, paste its paths into `registry/components/icon/icons.ts`.

## Accessibility

- Aim for WCAG 2.2 AA: text 4.5:1 or better on the grounds each token names. Buttons and badges are the exception, above.
- The edge of a field carries the 3:1 boundary: its bottom stop in light, its top stop in dark.
- Every icon-only button has `aria-label` and a Tooltip.

## Beyond UI SDK

Badge and Spinner come from the original sketches. Card and Table were added because dashboards need them. IUI has no logo yet, so its name is set in plain Switzer.
