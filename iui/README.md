# IUI

Svelte 5 components on [UI SDK](https://ui-sdk.dev). Copy them in and own them.

## Set up

```bash
npm i @ui-sdk/svelte @ui-sdk/core
```

Copy `src/lib` into your SvelteKit project, then in `src/routes/+layout.svelte`:

```svelte
<script>
  import "$lib/styles/iui.css"
</script>
```

```svelte
<script>
  import { Button } from "$lib/components/ui/button"
</script>
<Button variant="primary">Add server</Button>
```

- Dark: `data-theme="dark"` on `<html>` or any element.
- RTL: `dir="rtl"`. Compact: `data-density="compact"`.
- Tailwind v4: in your global CSS, import `iui.css`, then `tailwindcss`, then `tailwind.css`.

## Fonts

Add to `src/app.html`. The font files are not in this folder; check Switzer's license on Fontshare before bundling them in a public repo.

```html
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600&display=swap">
```

## Publish the registry

Set `homepage` in `registry.json`, run `npm run registry:build`, and host `static/r`. People then run:

```bash
npx shadcn-svelte@latest add https://YOUR-SITE/r/button.json
```

## Folders

- `src/lib/components/ui`: components. `src/lib/styles`: tokens and styles.
- `CLAUDE.md` and `DESIGN.md`: rules for Claude Code.
- `examples`: one demo per component, plus `Dashboard.svelte`.
- `icons`: 58 SVG files.
- `figma`: light, dark and size tokens in the W3C format, for Figma variables.
