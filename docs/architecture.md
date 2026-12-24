# Architecture

| Path                          | Contents                                                        |
| ----------------------------- | --------------------------------------------------------------- |
| `registry/base/`              | Layer order, tokens, component styles                           |
| `registry/components/<name>/` | `index.ts`, and wrappers or new components where needed         |
| `registry/registry.json`      | UI SDK version and dependencies between components              |
| `packages/cli/`               | `iui init`, `add`, `list`                                       |
| `apps/docs/`                  | One demo page per component, the catalog, and the browser tests |
| `apps/storybook/`             | Storybook, with stories generated from the demos                |
| `scripts/status.js`           | Coverage and version checks                                     |

## Components

`index.ts` re-exports `@ui-sdk/svelte/<name>`. A wrapper takes the UI SDK name
when a part always needs the same children, for example a check mark in
`SelectItem`. It passes on every prop, binding and `children` state, and the
plain part is exported as `SelectItemPrimitive`. Badge, Card, Icon, Spinner and
Table do not exist in UI SDK. See [decision 0002](decisions/0002-own-design-and-wrappers.md).

## Styling

Every UI SDK part has a `data-slot` attribute and state attributes such as
`data-open`. CSS that targets them also reaches the parts UI SDK renders
itself, for example a `Select` given `items`. The look is described in
[design.md](design.md).

| File             | Contents                                                       |
| ---------------- | -------------------------------------------------------------- |
| `layers.css`     | `ui-sdk, theme, base, ui-defaults, iui, components, utilities` |
| `tokens.css`     | Colors, sizes, radii, fonts                                    |
| `components.css` | The design: seven recipes, then one section per component      |
| `extras.css`     | Parts the design does not cover yet                            |

UI SDK's `web.css` is imported into `ui-defaults`. In its own `ui-sdk` layer it
would lose to Tailwind's reset, since that layer is always declared first.
Utility classes win over IUI.

Themes: colors follow the system preference, and `data-theme="light"` or
`"dark"` overrides it. `pnpm sync` writes the system dark block in `tokens.css`
from the dark theme. `data-density="compact"` tightens sizes. Right to left
works through `dir="rtl"`.

The fonts, Switzer, Vazirmatn and Manrope (buttons and badges), are not shipped.
Link them in your app, as
`apps/docs/src/app.html` does; without them the system font is used.

Tailwind CSS is optional for the component styles.

## CLI

The registry ships inside the CLI package, so no server is needed. `add` copies
a component and what it depends on, regenerates `ui.css`, and installs the
exact UI SDK version. It never replaces an edited file without `--overwrite`.

## Demos and stories

`apps/docs/src/demos/<name>.svelte` is the basic demo, and
`apps/docs/src/catalog/` shows all of them on one page. Variants live in
`demos/<name>/`, and `pnpm sync` writes one story for each. `pnpm check` fails
when a part that UI SDK exports appears in none of them or in a wrapper.

## UI SDK upgrades

1. Change the version in `registry/registry.json` and `package.json`.
2. Run `pnpm install`, then `pnpm check`: new components are reported missing.
3. Run `pnpm test`, and look at the demos.

Compare upstream's wrapper-related parts and `web.css` changes by hand.
