# Styling and Tokens

Status: Phase 5 complete. The token files, light/dark themes, Tier 1 components,
and Tier 2 UI SDK-backed components are built.

## Visual direction

Working name: **Warm Paper and Ink**.

The direction is restrained and contemporary, with an editorial touch:

- **Calm surfaces.** Warm paper backgrounds and near-white surfaces in light
  mode; deep blue-ink surfaces in dark mode.
- **Confident primary.** A deep pine teal for primary actions in light mode
  and a brighter mint-teal in dark mode.
- **Warm accent.** Apricot in light mode; muted amber in dark mode. Use it for
  highlights and selection, not as a second primary.
- **Clear type hierarchy.** System sans for interface text. System serif for
  display headings only. No web font dependency.
- **Quiet elevation.** 1px borders and soft, low-opacity shadows. Use shadows
  only to show layering: cards, popovers, dialogs.
- **Purposeful motion.** Short transitions for state changes. No decorative
  movement.

This direction is a starting point and is easy to re-skin through tokens. Do
not invent a brand name or logo.

## Design principles

1. Use semantic tokens, not hardcoded theme colors, in component source.
2. Keep behavior separate from visual styling.
3. Prefer native HTML semantics and simple markup.
4. Make every state visible: hover, active, focus-visible, disabled, selected,
   invalid.
5. Use logical CSS properties so layouts work in RTL.
6. Respect `prefers-reduced-motion`.
7. Keep global CSS opt-in and non-destructive.

## Token files

Canonical styles live in `registry/styles/`:

| File          | Purpose                                                                                                                                   |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `tokens.css`  | Non-color tokens: fonts, type scale, spacing, control heights, radii, borders, shadows, motion, focus ring, icon sizes, disabled opacity. |
| `themes.css`  | Semantic color tokens for light and dark (including `--ui-overlay`), plus the Tailwind CSS 4 `@theme inline` bridge.                      |
| `globals.css` | Imports `tokens.css` and `themes.css`. Adds small base styles in `@layer base`. Does not reset margins, padding, headings, or lists.      |

The docs app imports them in `apps/docs/src/app.css`. UI SDK components also
need the UI SDK layer declared first:

```css
@import '@ui-sdk/core/layer.css';
@import 'tailwindcss';
@import '../../../registry/styles/globals.css';

@source '../../../registry';
```

`layer.css` only declares the cascade layer order so our Tailwind utilities
win over UI SDK base styles. Do not import `@ui-sdk/core/web.css`. Consumers
add the same `layer.css` import before Tailwind; `init` copies the style files
and adds the `globals.css` import, and `add` prints a reminder when it installs
a UI SDK-backed component. The files stay editable in the consumer project.

## Tailwind CSS 4 bridge

`themes.css` maps tokens to Tailwind utilities with `@theme inline`:

- Colors: `bg-background`, `text-foreground`, `bg-surface`, `bg-overlay`,
  `text-muted-foreground`, `bg-primary`, `text-primary-foreground`,
  `bg-secondary`, `bg-accent`, `bg-destructive`, `border-border`,
  `border-input`, `ring-ring`, and related `*-foreground` pairs.
- Fonts: `font-sans`, `font-serif`, `font-mono`.
- Text sizes: `text-xs` through `text-5xl`, with line heights from the token
  scale.
- Tracking: `tracking-tight`, `tracking-display`.
- Spacing: `--spacing` maps to `--ui-space-unit` (`0.25rem`).
- Radii: `rounded-xs`, `rounded-sm`, `rounded-md`, `rounded-lg`,
  `rounded-xl`, `rounded-full`.
- Shadows: `shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg`.

Prefer these utilities in components. Use raw `var(--ui-*)` values only for
properties that Tailwind does not map, such as motion durations, control
heights, icon sizes, and focus ring widths.

## Typography scale

| Token            | Size            | Line height | Use                           |
| ---------------- | --------------- | ----------- | ----------------------------- |
| `--ui-text-xs`   | 0.75rem / 12px  | 1.125rem    | Captions, metadata            |
| `--ui-text-sm`   | 0.875rem / 14px | 1.375rem    | Labels, helper text, controls |
| `--ui-text-base` | 1rem / 16px     | 1.625rem    | Body text                     |
| `--ui-text-lg`   | 1.125rem / 18px | 1.75rem     | Lead text                     |
| `--ui-text-xl`   | 1.25rem / 20px  | 1.875rem    | Card titles                   |
| `--ui-text-2xl`  | 1.5rem / 24px   | 2rem        | Section headings              |
| `--ui-text-3xl`  | 1.875rem / 30px | 2.375rem    | Page headings                 |
| `--ui-text-4xl`  | 2.25rem / 36px  | 2.625rem    | Display headings              |
| `--ui-text-5xl`  | 3rem / 48px     | 1.08        | Large display                 |

Weights: `400` regular, `500` medium, `600` semibold. Avoid weight `700` in
components; semibold is the strongest UI weight.

## Spacing scale and density

Base unit: `0.25rem` (4px). Named steps: `1` (4px), `2` (8px), `3` (12px),
`4` (16px), `5` (20px), `6` (24px), `8` (32px), `10` (40px), `12` (48px), `16`
(64px), `20` (80px), `24` (96px). Tailwind spacing utilities use the same
4px base.

Density philosophy: comfortable by default, not cramped.

| Control size     | Height         | Token             |
| ---------------- | -------------- | ----------------- |
| Small            | 2rem / 32px    | `--ui-control-sm` |
| Medium (default) | 2.25rem / 36px | `--ui-control-md` |
| Large            | 2.75rem / 44px | `--ui-control-lg` |

Use `gap` and `padding-inline` for control spacing. Avoid fixed widths unless
the content needs them.

## Radii

| Token              | Value           | Utility        |
| ------------------ | --------------- | -------------- |
| `--ui-radius-xs`   | 0.25rem / 4px   | `rounded-xs`   |
| `--ui-radius-sm`   | 0.375rem / 6px  | `rounded-sm`   |
| `--ui-radius-md`   | 0.625rem / 10px | `rounded-md`   |
| `--ui-radius-lg`   | 0.875rem / 14px | `rounded-lg`   |
| `--ui-radius-xl`   | 1.25rem / 20px  | `rounded-xl`   |
| `--ui-radius-full` | 9999px          | `rounded-full` |

Use `rounded-md` for controls, `rounded-lg` for cards and panels, and
`rounded-xl` for large containers. Use `rounded-full` only for pills, avatars,
and circular icon buttons.

## Borders and shadows

- Default border width: `1px` (`--ui-border-width`). Strong border:
  `2px` (`--ui-border-width-strong`), for selected or emphasized elements only.
- Borders use `--ui-border`. Form control outlines use `--ui-input`, which has
  at least 3:1 contrast against background and surface.
- Shadows are soft and tinted with ink. `shadow-xs` is for resting cards,
  `shadow-sm` for raised controls, `shadow-md` for popovers, and `shadow-lg`
  for dialogs or focal overlays.
- Do not combine a strong border and a large shadow on the same element.

## Motion

| Token                   | Value                           | Use                              |
| ----------------------- | ------------------------------- | -------------------------------- |
| `--ui-duration-instant` | 75ms                            | Color changes on press           |
| `--ui-duration-fast`    | 150ms                           | Hover, focus, button feedback    |
| `--ui-duration-normal`  | 200ms                           | Popovers, tooltips, small panels |
| `--ui-duration-slow`    | 300ms                           | Dialog entrance, larger surfaces |
| `--ui-ease-standard`    | `cubic-bezier(0.2, 0, 0, 1)`    | General transitions              |
| `--ui-ease-out`         | `cubic-bezier(0.16, 1, 0.3, 1)` | Entering elements                |
| `--ui-ease-in`          | `cubic-bezier(0.4, 0, 1, 1)`    | Leaving elements                 |

Use `transition-colors` or `transition` with token durations. Do not animate
layout properties when a transform or opacity transition is enough. In
`globals.css`, `prefers-reduced-motion: reduce` limits animation and transition
durations to `0.01ms` and disables smooth scrolling.

## Light and dark themes

Light is the default. The theme selectors are in `registry/styles/themes.css`:

```css
:root,
[data-theme='light'] {
	/* light color tokens */
}

[data-theme='dark'] {
	/* dark color tokens */
}
```

Ways to use themes:

- Set `data-theme="dark"` or `data-theme="light"` on `<html>` to switch the
  whole page.
- Set `data-theme="dark"` on any container to scope dark tokens to its subtree.
- Do not access `document` at module scope. Change the attribute in an event
  handler or after mount, as shown in `apps/docs/src/routes/themes/+page.svelte`.

### Overriding tokens

Any token can be overridden by a consumer:

```css
:root {
	--ui-primary: oklch(0.46 0.15 40);
	--ui-primary-foreground: oklch(0.985 0.008 40);
	--ui-radius-md: 0.5rem;
}
```

Set the variables on a subtree to override only that part of the page:

```html
<div style="--ui-primary: oklch(0.46 0.15 40)">...</div>
```

## Interaction state conventions

- **Hover:** change background or foreground with opacity or color mix, for
  example `hover:bg-primary/90` or `hover:bg-muted`. Keep text contrast at
  least 4.5:1 after the change.
- **Active:** use a slightly stronger change than hover. Avoid moving layout.
- **Focus-visible:** show an outline using `--ui-ring` with
  `--ui-focus-ring-width` (2px) and `--ui-focus-ring-offset` (2px). The global
  `:focus-visible` rule is a fallback; components can use
  `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`.
- **Disabled:** use the native `disabled` attribute where possible. Custom
  widgets use `aria-disabled="true"`. Apply `cursor: not-allowed` and opacity
  `--ui-disabled-opacity` (0.55). Do not rely on color alone.
- **Selected / checked / open:** expose state through ARIA attributes and
  styling (for example `aria-selected`, `data-selected`, `data-highlighted`,
  or `data-state`). Do not use selected styling as the only signal.
- **Overlay:** dialog and popover backdrops use `bg-overlay`. Popup panels
  use top layer placement from UI SDK, so they sit above page content without
  a manual z-index scale.
- **Invalid:** connect an error message with `aria-describedby` and
  `aria-invalid="true"`. Use `--ui-destructive` for the message and border.

## Contrast expectations

The default palette was checked with a WCAG contrast calculation. Targets:
text pairs at least 4.5:1; primary, ring, destructive, and input boundaries at
least 3:1 against background and surface.

Verified ratios (light / dark):

| Pair                                 | Light | Dark  |
| ------------------------------------ | ----- | ----- |
| foreground / background              | 16.57 | 16.52 |
| foreground / surface                 | 17.16 | 15.47 |
| primary-foreground / primary         | 8.87  | 8.51  |
| secondary-foreground / secondary     | 13.01 | 12.63 |
| accent-foreground / accent           | 11.92 | 10.69 |
| destructive-foreground / destructive | 6.26  | 6.02  |
| muted-foreground / muted             | 6.24  | 7.14  |
| muted-foreground / background        | 6.82  | 8.30  |
| muted-foreground / surface           | 7.06  | 7.77  |
| ring / background                    | 6.78  | 8.70  |
| input / background                   | 3.10  | 3.47  |
| input / surface                      | 3.21  | 3.25  |

`--ui-border` is decorative and lower contrast by design (about 1.6:1 against
surface). Form controls use `--ui-input` instead. Check contrast again if the
palette changes.

## Icon sizing and alignment

| Token          | Size           |
| -------------- | -------------- |
| `--ui-icon-xs` | 0.75rem / 12px |
| `--ui-icon-sm` | 1rem / 16px    |
| `--ui-icon-md` | 1.25rem / 20px |
| `--ui-icon-lg` | 1.5rem / 24px  |

Use `--ui-icon-stroke` (`1.75`) for line icons. Match icon size to adjacent
text: `icon-sm` with `text-sm`, `icon-md` with `text-base` or larger controls.
Align icons with flex `items-center` and use logical gaps (`gap-2`). Do not
mirror directional icons in RTL unless the icon shows direction (for example
arrows on next/back actions).

## RTL support

Use logical properties in CSS and logical utilities in Tailwind:

- Spacing: `padding-inline`, `padding-inline-start` / `padding-inline-end`;
  Tailwind `ps-*`, `pe-*`, `ms-*`, `me-*`.
- Positioning: `inset-inline-start` / `inset-inline-end`; Tailwind `start-*`,
  `end-*`.
- Text alignment: `text-align: start` / `end`; Tailwind `text-start`,
  `text-end`.
- Borders and corners: `border-inline-start`, `border-start-start-radius`;
  Tailwind `border-s`, `border-e`, `rounded-s-md`, `rounded-e-md`.
- Avoid `left`, `right`, `ml-*`, `mr-*`, `pl-*`, `pr-*`, `text-left`, and
  `text-right` unless the design truly must not flip.

Set `dir="rtl"` on `<html>` or a container. Components must not hardcode
`dir="ltr"`. UI SDK popups and keyboard navigation follow the `dir`
attribute; Tier 2 components use logical spacing and alignment utilities.

## Preview page

The docs app has a theme preview at `/themes`:

- Light/dark toggle updates `data-theme` on `<html>`.
- Swatches show every semantic color token and the paired foreground colors.
- Typography, radii, shadows, and control heights use the tokens.
- One panel sets `data-theme="dark"` locally to show scoped themes.
- One panel overrides `--ui-primary` and `--ui-primary-foreground` inline to
  show consumer overrides.

The Playwright tests in `apps/docs/src/routes/themes/themes.e2e.ts` check the
light/dark toggle and the scoped dark panel.
