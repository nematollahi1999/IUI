# IUI

Open source Svelte 5 component library for dashboards, built on UI SDK (`@ui-sdk/svelte`, `@ui-sdk/core`). shadcn-style: users copy the files.

Read `DESIGN.md` before any visual work. It is the source of truth for the look.

## Where things are

- `src/lib/components/ui/<name>/`: components. `index.ts` re-exports the UI SDK parts; `.svelte` files wrap the ones that need icons or inner parts.
- `src/lib/styles/tokens.css`: all values. `components.css`: all component styles. `iui.css`: the one file apps import. `tailwind.css`: Tailwind v4 theme.
- `src/lib/components/ui/icon/icons.ts`: the icon set.
- `examples/`: a working demo per component. `Dashboard.svelte` shows them together.
- `registry.json`: the shadcn-svelte registry. Update it when files are added.
- UI SDK docs: `node_modules/@ui-sdk/svelte/docs/llms.txt`. Check a part's real API there; never guess.

## Rules

- Never rebuild behavior, focus or ARIA that UI SDK already gives. Style its parts through `data-slot` and state attributes.
- Never hard-code a color, radius or size that has a token. If one is missing, add it to `tokens.css` for light and dark.
- 2px gradient edge (`--border-edge`) only on things you click. 1px (`--border-line`) on everything else.
- Pressed and open states shift the fill slightly. Gradients never flip.
- Big areas (dialog, dropdown, drawer, toast, card, table) use the `--color-area-*` gradient and its slightly transparent edge. No shadows.
- Fields use a stronger gray when active, never blue.
- `--radius-control` is for buttons. Fields use `--radius-field`, areas use popup, surface or dialog.
- Every new component uses one of the seven recipes in `DESIGN.md`: add its `data-slot` to that recipe's selector list in `components.css`, then add only what is specific to it.
- Styles stay inside `@layer iui`, so Tailwind classes can override them.
- Logical CSS properties only. Everything must work in RTL, in both themes and with `data-density="compact"`.
- Icons come from `<Icon name>`. No icon packages.
- Svelte 5 runes and snippets. No `export let`, no slots.

## Done means

1. Demo in `examples/` covers default, hover, focus, disabled and, for fields, error.
2. Checked in light, dark and RTL.
3. `svelte-check` passes with 0 errors.
4. Entry added to `registry.json`.
