# Testing

## Unit tests (Vitest)

```bash
pnpm test:unit
```

The docs app test config is in `apps/docs/vite.config.ts`. Tests match
`src/**/*.{test,spec}.{js,ts}` and run in the `node` environment. The CLI test
config is in `packages/cli/vitest.config.ts` and matches `tests/**/*.spec.ts`.
Current unit tests:

- `apps/docs/src/lib/placeholders.spec.ts` checks centralized placeholders.
- `apps/docs/src/lib/registry/components.spec.ts` checks Button, Badge, and
  Separator variant defaults, variant classes, class override merging, and
  inferred variant types.
- `packages/cli/tests/schema.spec.ts` checks registry manifest, item, index,
  and `components.json` validation, including unsafe paths and cycles.
- `packages/cli/tests/resolve.spec.ts` checks registry dependency ordering,
  cycles, unknown items, alias resolution, and path traversal rejection.
- `packages/cli/tests/source.spec.ts` checks the remote registry source with a
  local HTTP server, including errors and missing file content.
- `packages/cli/tests/cli.spec.ts` runs the CLI against temporary fixture
  projects: `init`, `add`, `list`, style copy, CSS import, conflict refusal,
  `--overwrite`, `--dry-run`, dependency declaration, dependency ordering,
  pinned UI SDK versions, registry dependencies, the `layer.css` reminder, and
  traversal rejection.
- `packages/cli/tests/fixture-check.spec.ts` creates a SvelteKit-style fixture
  in `.tmp/`, runs `init` and `add` for all seventeen components (resolving
  `button` for Dialog, Popover, Dropdown Menu, Tooltip, and Combobox), checks
  the pinned UI SDK versions, then runs `svelte-check` and expects 0 errors and
  0 warnings. It also type-checks Textarea, Spinner, Checkbox, and Switch.

## Browser tests (Playwright)

Install browsers once:

```bash
pnpm --filter docs exec playwright install
```

Then run:

```bash
pnpm test:e2e
```

Playwright config is `apps/docs/playwright.config.ts`. It runs
`pnpm run build && pnpm run preview`, waits for port `4173`, and matches
`**/*.e2e.{ts,js}`. Tests:

- `apps/docs/src/routes/page.svelte.e2e.ts` checks the landing page heading
  and that Tailwind applies a background color to `<main>`.
- `apps/docs/src/routes/themes/themes.e2e.ts` checks the light/dark toggle
  changes the body background and that a scoped `data-theme="dark"` panel
  differs from the light page background.
- `apps/docs/src/routes/components/components.e2e.ts` checks Button variants,
  sizes, and disabled state; Input labels, binding, disabled, invalid, and
  focus-visible states; Textarea labels, binding, disabled, invalid, and
  focus-visible states; Spinner sizes and status labels; Checkbox pointer,
  keyboard, indeterminate, and disabled states; Switch role, pointer, keyboard,
  and disabled states; Badge styles and Separator semantics; Dialog and
  Popover open/focus/Escape/focus-return; Tabs arrow navigation, disabled
  skipping, and panel switching; Dropdown Menu group labelling, arrow focus,
  selection, Escape, and focus return; Select value, hidden input, keyboard
  choice, Escape, and focus return; Tooltip keyboard focus opening, shortcut
  text, Escape close, and focus return; Accordion default open item, panel
  switching, and keyboard toggle; Combobox filtering, keyboard selection,
  bound value update, and closing; and dark theme token updates.

To use installed Chrome instead of bundled Chromium:

```bash
PLAYWRIGHT_CHANNEL=chrome pnpm test:e2e
```

The `channel` setting defaults to `undefined` (bundled Chromium) when the
variable is not set.

## Storybook check

```bash
pnpm --filter storybook check   # svelte-check on stories and registry source
pnpm build:storybook            # static Storybook build
```

Storybook 11 uses native Svelte stories in `apps/storybook/src/stories/` for
all seventeen components. `svelte-check` reported 0 errors and 0 warnings. The static
build succeeded. Earlier headless Chrome checks loaded the built stories and
confirmed applied token styles, five distinct Button variants, the invalid
Input border, Separator ARIA orientation, Badge variants, dark theme switching,
and no page errors. Phase 5 checks on the static build also verified Dialog
focus/Escape/focus return, Popover placement and focus, Tabs keyboard and
disabled behavior, Dropdown Menu focus and selection, and Select value/hidden
input/keyboard selection. A separate check found the story: Select opened and
selected by keyboard; the Escape-close behavior is covered by the docs
e2e test, which passed.

## Checks

```bash
pnpm check   # registry validation, svelte-kit sync + svelte-check, and CLI tsc
pnpm lint    # Prettier check + ESLint
pnpm build   # production build, including storybook-static
```

In Phase 1, browser tests were not run because Playwright browsers were not
installed; test discovery was checked with `playwright test --list`. In
Phase 2, all three browser tests passed in local Chrome. In Phase 3, all seven
browser tests passed in local Chrome with
`PLAYWRIGHT_CHANNEL=chrome pnpm --filter docs test:e2e`. In Phase 5, all 12
browser tests passed in local Chrome after the UI SDK SSR fix and the Tabs
focus adjustment. After Tooltip, Accordion, and Combobox were added, all 15
browser tests passed in local Chrome. After Textarea, Spinner, Checkbox, and
Switch were added, all 18 browser tests passed in local Chrome. Bundled
Chromium is still not installed.

## Registry and fixture checks (Phase 4)

```bash
pnpm validate:registry   # manifest, files, dependency graph
pnpm build:registry      # writes dist/registry/index.json and <name>.json
pnpm --filter @your-scope/cli test:unit
```

The fixture test runs `svelte-check` on all seventeen copied components in a
SvelteKit-style project and passes with 0 errors and 0 warnings. The CLI tests
run with `--no-install` so they do not need network access; they check that
`package.json` gains `tailwind-variants` and pinned UI SDK versions, and that
`button` is installed for components that depend on it.

## Consumer fixture check (Phase 3)

Phase 3 verified copied component source in a temporary consumer-style project
under `.tmp/phase3-consumer` (removed after the check):

- Copied component files into `src/lib/components/ui/<name>/` and styles into
  `src/styles/`.
- Used a `$lib` Vite and TypeScript alias and imported component folders
  through `index.ts`.
- `svelte-check` reported 0 errors and 0 warnings.
- `vite build` succeeded.
- A Chrome smoke check loaded the built app, found the heading and controls,
  confirmed the disabled button, and typed into the Input to confirm
  `bind:value` rendered as `Value: Ada`.
- A temporary type probe with invalid `variant` and `size` values produced the
  expected TypeScript errors; the probe was removed.

Phase 4 replaced this manual check with permanent CLI fixture integration
tests (`packages/cli/tests/fixture-check.spec.ts`).
