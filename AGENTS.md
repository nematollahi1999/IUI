# AGENTS.md

IUI: a source-first Svelte 5 library over UI SDK. Read `STATUS.md`,
`ROADMAP.md` and `docs/architecture.md` before a task.

`docs/original-spec.md` is the first brief, kept for history. Where it differs
from `docs/decisions/`, the decisions win.

## Rules

- Read `docs/design.md` before any visual work.
- `index.ts` re-exports `@ui-sdk/svelte/<name>`. Never rebuild behavior, focus
  or ARIA. Write a wrapper only to add children a part always needs: keep its
  name, every prop, binding and `children` state, and export the plain part as
  `<Name>Primitive`.
- Styles are plain CSS in `@layer iui`, selected by `data-slot` and state
  attributes. Use the tokens in `tokens.css` and logical properties. Put
  additions in `extras.css`; keep `components.css` comparable with the design.
- Icons come from `<Icon name>`.
- Check APIs against the installed `.d.ts` files. Never guess them.
- One UI SDK version: `registry/registry.json`, matched by `package.json`.
- Every component has a folder, and a demo in `apps/docs/src/demos/`. Variants
  go in `apps/docs/src/demos/<name>/`; each becomes a story. Every exported part
  must appear in one of them or in a wrapper.
- Work in small steps, run the checks, and report real results.
- Passing tests do not prove a component looks right. Look at it.

## Commands

`pnpm check`, `pnpm lint`, `pnpm test:unit`, `pnpm test:e2e`, `pnpm build`,
`pnpm storybook`, `pnpm sync` (rewrites the status table, docs stylesheet and
stories).
