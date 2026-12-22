# 0002: Our own design, with thin wrappers

Date: 2026-12-22. Status: accepted. Replaces the styling parts of 0001.

## Context

The owner's design system arrived as tokens, one stylesheet, an icon set,
wrapper components and examples. It draws check marks, chevrons and close
buttons with its own icons, and adds Badge, Card, Icon, Spinner and Table.

## Decision

- Use the design's `tokens.css` and `components.css` nearly unchanged, so a new
  version of the design can be compared line by line. Additions go in `extras.css`.
- UI SDK's `web.css` stays as the structural default, imported into the
  `ui-defaults` layer.
- Where a part always needs the same children, ship a small wrapper under the
  UI SDK name. It keeps every prop, binding and `children` state, and the plain
  part is also exported as `<Name>Primitive`.

## Consequences

- Common components take less code to use.
- Code copied from UI SDK's docs can draw a mark twice, for example a
  `SelectItemIndicator` inside `SelectItem`. Remove it or use the primitive.
- Wrappers have to be checked on each UI SDK upgrade.
