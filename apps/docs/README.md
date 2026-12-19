# Docs App

SvelteKit 3 documentation app for the component registry. Styles use Tailwind
CSS 4 through the Vite plugin.

Run from the workspace root:

```bash
pnpm dev
pnpm --filter docs check
pnpm --filter docs build
```

The stylesheet entry is `src/app.css`. The placeholder landing page uses
Tailwind utility classes to verify the styling setup.
