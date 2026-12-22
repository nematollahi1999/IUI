# Roadmap

Goal: a professional Svelte library covering every UI SDK component, with its
own design. Current state: [STATUS.md](STATUS.md).

## 1. Foundation and coverage (done)

All 56 components, CLI, demos, coverage check, browser tests.

## 2. Design (next)

- [ ] Choose the visual direction.
- [ ] Set tokens in `registry/base/tokens.css`.
- [ ] Restyle shared styles, then components in groups: forms, overlays,
      navigation, data, date and time.
- [ ] Decide on variants and sizes (button first).
- [ ] Look at every component in light, dark and RTL.

Exit: nothing looks like the baseline theme.

## 3. Quality

- [ ] Keyboard and form tests for each interactive component.
- [ ] Accessibility checks with popups open.
- [ ] Firefox and WebKit.
- [ ] Manual screen reader pass.

## 4. Documentation site

- [ ] Our own examples, several per component.
- [ ] A page per component: install, usage, parts, keyboard, styling hooks.
- [ ] Installation and theming guides, search, mobile navigation.

## 5. Release

- [ ] Owner: license, package name, npm scope, domain.
- [ ] Publish the CLI.
- [ ] Try making the registry installable with the `shadcn-svelte` CLI.
- [ ] Changelog, release workflow, issue and PR templates.
- [ ] README with screenshots and a live demo.
