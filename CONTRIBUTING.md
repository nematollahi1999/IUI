# Contributing

Read [STATUS.md](STATUS.md) and [docs/architecture.md](docs/architecture.md).

```bash
pnpm install
pnpm storybook
```

Before a pull request:

```bash
pnpm lint && pnpm check && pnpm test:unit && pnpm test:e2e && pnpm build
```

Browser tests need a browser: `pnpm --filter docs exec playwright install
chromium`, or set `PLAYWRIGHT_CHANNEL=chrome` to use installed Chrome.

- One component or fix per pull request.
- Component styles go in `registry/`, never in the docs app.
- Include a screenshot for visual changes.
- Do not add files copied from other libraries without recording their license
  in `NOTICE`.
