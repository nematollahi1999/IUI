# 0003 — Phase 2 visual foundation decisions

Date: 2026-12-17
Status: accepted

## Context

Phase 2 defines the original visual direction, semantic tokens, global base
styles, and a theme preview page. No components exist yet, so tokens must be
easy to re-skin and simple to consume in Phase 3.

## Decisions

1. **Working direction.** "Warm Paper and Ink": warm paper backgrounds and ink
   text, deep pine teal primary, warm apricot accent, system sans for UI text,
   system serif for display headings, quiet borders and soft shadows. No web
   font dependency.
2. **Token file split.**
   - `registry/styles/tokens.css` holds non-color tokens (type, spacing,
     control heights, radii, borders, shadows, motion, focus ring, icons,
     disabled opacity).
   - `registry/styles/themes.css` holds semantic light and dark color tokens
     and the Tailwind CSS 4 `@theme inline` mapping.
   - `registry/styles/globals.css` imports both and adds small opt-in base
     styles in `@layer base`. It does not reset margins, padding, headings, or
     lists.
3. **Theme selector.** Light tokens apply to `:root, [data-theme='light']`.
   Dark tokens apply to `[data-theme='dark']`. The attribute can go on `<html>`
   or on a container for a scoped theme. This supports page toggles and
   side-by-side previews without extra classes.
4. **Tailwind bridge.** `@theme inline` maps token variables to Tailwind
   utilities (`bg-background`, `text-foreground`, `rounded-md`, `shadow-sm`,
   `font-serif`, `text-base`, `tracking-display`, and so on). Components should
   use these utilities instead of raw hex colors or one-off values.
5. **Contrast.** Text pairs target WCAG AA 4.5:1; primary, ring, destructive,
   and input boundaries target 3:1. The first input border values did not reach
   3:1, so input was adjusted to `oklch(0.65 0.016 85)` in light mode and
   `oklch(0.52 0.016 255)` in dark mode. Verified ratios are in
   `docs/architecture/styling-and-tokens.md`.
6. **Motion and accessibility.** Motion uses short durations (75–300ms) and
   three easing curves. `globals.css` contains a reduced-motion rule, a
   `:focus-visible` outline with `--ui-ring`, and disabled cursor/opacity
   rules.
7. **No webfonts.** Typography uses system stacks so the registry adds no font
   dependency and no network request.
8. **Docs preview.** Added `/themes` with a light/dark toggle, semantic color
   swatches, foreground pairs, typography, radii, shadows, control heights, a
   scoped dark panel, and a local token override panel. The landing page now
   consumes semantic tokens and links to the preview.
9. **Internal links.** SvelteKit 3 ESLint requires `resolve()` from
   `$app/paths` for internal links. Both docs links use `resolve()`.
10. **Playwright channel option.** `apps/docs/playwright.config.ts` accepts
    `PLAYWRIGHT_CHANNEL=chrome` to use installed Chrome. Default remains bundled
    Chromium. Phase 2 tests ran with local Chrome because bundled browsers were
    not installed.

## Consequences

- Phase 3 components should consume semantic utilities and tokens, not raw
  palette values.
- Palette or token changes must update
  `docs/architecture/styling-and-tokens.md` and the contrast table.
- Consumer overrides are plain CSS custom properties on `:root` or a subtree.
- Browser tests ran in Chrome for Phase 2. Bundled Chromium still needs
  `playwright install` on machines without Chrome.
