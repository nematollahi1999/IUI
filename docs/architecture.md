# Architecture

| Path                          | Contents                                                 |
| ----------------------------- | -------------------------------------------------------- |
| `registry/base/`              | Cascade layer order, tokens, styles shared by components |
| `registry/components/<name>/` | `index.ts` re-export and `<name>.css`                    |
| `registry/registry.json`      | UI SDK version and dependencies between components       |
| `packages/cli/`               | `iui init`, `add`, `list`                                |
| `apps/docs/`                  | One demo page per component, and the browser tests       |
| `apps/storybook/`             | Storybook, with stories generated from the demos         |
| `scripts/status.js`           | Coverage and version checks                              |

## Styling

Every UI SDK part has a `data-slot` attribute and state attributes such as
`data-open`. CSS that targets them also reaches the parts UI SDK renders
itself, for example a `Select` given `items`.

Layer order is `ui-sdk, theme, base, iui, components, utilities`. So IUI wins
over Tailwind's reset, and utility classes win over IUI.

A component without its own CSS file is styled by `base/base.css`, where
selectors cover several components.

Tokens are in `base/tokens.css`. Colors follow the system preference;
`data-theme="light"` or `data-theme="dark"` overrides it.

Tailwind CSS is optional for the component styles.

## CLI

The registry ships inside the CLI package, so no server is needed. `add` copies
a component and what it depends on, regenerates `ui.css`, and installs the
exact UI SDK version. It never replaces an edited file without `--overwrite`.

## Demos and stories

`apps/docs/src/demos/<name>.svelte` is the basic demo. Variants live in
`demos/<name>/`, and `pnpm sync` writes one story for each. `pnpm check` fails
when a part that UI SDK exports appears in none of them.

## UI SDK upgrades

1. Change the version in `registry/registry.json` and `package.json`.
2. Run `pnpm install`, then `pnpm check`: new components are reported missing.
3. Run `pnpm test`, and look at the demos.

The baseline CSS is not regenerated: it is ours to edit. Compare upstream's
`web.css` changes by hand.
