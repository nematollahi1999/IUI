# 0001: Restart on UI SDK's own components

Date: 2026-12-22. Accepted by the project owner.

## Context

The first version (commit `b186569`) rebuilt 15 components from native
elements and UI SDK primitives. Its `Switch` submitted no form value, form
controls did not connect to `Field`, `Select` took one string, and 41
components were missing. Its CLI could not run once installed from npm.

## Decision

- Re-export UI SDK's Svelte components. Style them by `data-slot` in CSS.
- Start the look from UI SDK's default theme, split per component, until the
  design is chosen.
- Plain CSS with tokens, not Tailwind utilities or `tailwind-variants`.
- A small CLI with the registry bundled inside it.
- One demo per component, shown by the docs app and by Storybook.

## Consequences

- All UI SDK features and types are available, with little code to maintain.
- Markup is UI SDK's. A design that needs different structure needs a wrapper
  for that component.
- There are no `variant` or `size` props yet.
- The earlier `Badge` and `Spinner` are gone; UI SDK has no equivalent.
