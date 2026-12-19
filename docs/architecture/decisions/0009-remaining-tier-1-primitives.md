# 0009 — Remaining Tier 1 primitives

Date: 2026-12-19
Status: accepted

## Context

Button, Input, Label, Badge, and Separator were built in Phase 3. Four Tier 1
primitives from the roadmap were still pending: Textarea, Spinner, Checkbox,
and Switch. They use native HTML and Svelte only, without UI SDK behavior.

## Decisions

1. **Textarea mirrors Input.** Native `<textarea>` with `bind:value`, default
   `rows = 3`, a minimum height, and the same border, surface, focus-visible,
   invalid, and disabled styling as Input. No visual variants.
2. **Spinner uses `role="status"`.** It renders a span with the `status` role
   and an `aria-label` that defaults to `Loading`. Consumers can override it
   with `label` or native `aria-label`. The SVG is decorative
   (`aria-hidden="true"`). Sizes `sm`, `md` (default), and `lg` are a
   `tailwind-variants` recipe. The spin animation uses
   `motion-reduce:animate-none` in addition to the global reduced-motion rule.
3. **Checkbox stays a native input.** The component renders a native
   `<input type="checkbox">` inside a wrapper span. It uses the native
   `checked` and `indeterminate` properties through `bind:checked` and
   `bind:indeterminate`; Svelte 5 supports `bind:indeterminate` on checkbox
   inputs. The input uses `appearance-none` with token colors for checked and
   indeterminate states, and a decorative SVG sibling shows the mark. The
   consumer `class` applies to the wrapper span so layout classes such as
   margins affect the whole control. Labels connect with native `for` and the
   input `id`.
4. **Switch uses a native button with `role="switch"`.** The component renders
   `<button type="button" role="switch" aria-checked={checked}>` with a
   bindable `checked` prop. It calls the consumer `onclick` after toggling.
   Native button behavior gives Enter and Space toggling without custom key
   handlers. The thumb position uses `justify-start` and `justify-end`, so it
   follows the text direction in RTL. Consumers name it with `aria-label` or
   `aria-labelledby`.
5. **Registry metadata.** `registry/registry.json` adds `textarea`, `spinner`,
   `checkbox`, and `switch`, each with `tailwind-variants` as the only npm
   dependency and no registry dependencies.
6. **Tests and docs.** Spinner variant tests are in
   `apps/docs/src/lib/registry/components.spec.ts`. Browser tests for
   Textarea, Spinner, Checkbox, and Switch are in
   `apps/docs/src/routes/components/components.e2e.ts`. Storybook stories,
   docs examples, and the CLI fixture cover all four components.

## Consequences

- All Tier 1 primitives from the roadmap are complete.
- Checkbox does not add custom focus or keyboard logic; native semantics cover
  it.
- Switch needs an accessible name from the consumer because it is a button,
  not a labelable form control.
- The next step is Phase 6 (documentation site).
