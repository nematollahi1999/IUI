# IUI

A Svelte 5 component library on top of [UI SDK](https://ui-sdk.dev/). UI SDK
provides the behavior. IUI adds styling that you own: plain CSS files copied
into your project.

**Status: early, not published.** All 56 UI SDK components, plus Badge, Card,
Icon, Spinner and Table, in one [design](docs/design.md): light and dark,
compact density and right to left.

## How it works

```text
registry/
  base/                  tokens and component styles, yours to edit
  components/select/
    index.ts             re-exports '@ui-sdk/svelte/select'
    select-item.svelte   adds the check mark
```

Components keep UI SDK's own parts and props, so nothing is lost or renamed.
Styles target each part's `data-slot` attribute. See
[docs/architecture.md](docs/architecture.md).

## Use it from this repository

In a Svelte project:

```bash
# in this repository: build the installable package
pnpm install
cd packages/cli && npm pack

# in your project
pnpm add -D /path/to/iui-cli-0.0.0.tgz
pnpm exec iui init
pnpm exec iui add dialog select      # or: --all
```

```svelte
<script lang="ts">
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectTrigger
	} from '#lib/components/ui/select/index.ts';
</script>
```

`iui init` adds its imports to the stylesheet that imports Tailwind, or to
`src/app.css`. Use `--css` to choose another. Utility classes you pass with `class` override component styles.

For component APIs, read the [UI SDK Svelte docs](https://ui-sdk.dev/docs/svelte/components).

## Develop

Node.js 24+ and pnpm 10.

```bash
pnpm install
pnpm storybook  # catalog and every component, on http://localhost:6006
pnpm dev        # demo site
pnpm test       # unit and browser tests
```

See [CONTRIBUTING.md](CONTRIBUTING.md), [STATUS.md](STATUS.md) and
[ROADMAP.md](ROADMAP.md).

## License

[MIT](LICENSE). Demos adapted from UI SDK are Apache-2.0; see [NOTICE](NOTICE).
The fonts are not part of this repository and have their own licenses.
