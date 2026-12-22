# AGENTS.md

IUI: a source-first Svelte 5 library over UI SDK. Read `STATUS.md`,
`ROADMAP.md` and `docs/architecture.md` before a task.

`docs/original-spec.md` is the first brief, kept for history. Where it differs
from `docs/decisions/`, the decisions win.

## Rules

- Components re-export `@ui-sdk/svelte/<name>`. Do not reimplement behavior,
  markup or props. Add a Svelte component only for something UI SDK cannot do.
- Styles are plain CSS in `@layer iui`, selected by `data-slot` and state
  attributes. Use the `--ui-*` tokens and logical properties.
- Check APIs against the installed `.d.ts` files. Never guess them.
- One UI SDK version: `registry/registry.json`, matched by `package.json`.
- Every component has a folder, and a demo in `apps/docs/src/demos/`. Variants
  go in `apps/docs/src/demos/<name>/`; each becomes a story. Every exported part
  must appear in one of them.
- Work in small steps, run the checks, and report real results.
- Passing tests do not prove a component looks right. Look at it.

## Commands

`pnpm check`, `pnpm lint`, `pnpm test:unit`, `pnpm test:e2e`, `pnpm build`,
`pnpm storybook`, `pnpm sync` (rewrites the status table, docs stylesheet and
stories).
