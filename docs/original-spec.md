# Build Specification: Source-First Svelte Component Library

> **Purpose:** Give this document to DeepSeek V4.1 Flash through
> Freebuff CLI as the primary project brief and execution contract.
>
> **Working mode:** Act as a senior Svelte 5, TypeScript,
> design-systems, accessibility, and developer-tooling engineer. Build
> the project incrementally in the current workspace. Do not merely
> describe what should be done: inspect the repository, make changes,
> run checks, and report verified results.
>
> **Product model:** A shadcn-style, source-first Svelte component
> registry. Developers install components into their own projects;
> component source files are copied into the consumer's workspace and
> remain fully editable.

------------------------------------------------------------------------

# 0. Critical instructions for the coding agent

Follow these rules throughout the project.

1.  **Read before writing.** Inspect the current workspace, package
    manager, installed tools, existing Svelte/Tailwind versions, and
    project conventions before changing anything.
2.  **Do not overwrite existing work.** If the workspace is not empty,
    inspect it and propose a safe integration plan. Preserve unrelated
    files.
3.  **Work in small verified phases.** Complete one phase, run its
    checks, summarize the result, and then proceed. Do not generate the
    entire project in one giant unverified pass.
4.  **Use current official documentation.** UI SDK is in beta and its
    APIs may change. Verify every UI SDK import, function, option,
    adapter API, and behavior against the current official docs and
    installed package types before implementing it.
5.  **Never invent APIs.** Do not assume a UI SDK API from memory or
    from examples for React, Vue, or another adapter. Use
    Svelte-specific APIs and confirm signatures in TypeScript
    declarations.
6.  **Keep the product source-first.** The CLI copies component source
    into the user's project. Do not make the consumer depend on a
    central `@brand/ui` runtime component package.
7.  **One source of truth.** The registry source is canonical.
    Documentation examples and CLI installation must be generated from
    or reference the same source.
8.  **No fake completion.** Never say a command, test, build, install,
    or browser check passed unless it was actually run and its output
    inspected.
9.  **Ask only when blocked by a consequential decision.** Use the
    defaults in this specification for ordinary choices. If a necessary
    choice cannot safely be inferred, ask one focused question rather
    than making a destructive assumption.
10. **Keep a decision log.** Record non-obvious architectural decisions
    in `docs/architecture/decisions/`.
11. **No premature abstraction.** Prefer a small working implementation
    over generic frameworks that have no current use.
12. **No unnecessary dependencies.** Explain why each runtime dependency
    is needed. Avoid adding a dependency merely for convenience when a
    small local utility is sufficient.
13. **Keep Svelte 5 idiomatic.** Use runes (`$props`, `$state`,
    `$derived`, `$effect`) where appropriate, snippets for renderable
    children, and current Svelte event conventions. Do not write legacy
    Svelte 4 patterns unless an interoperability reason is documented.
14. **Keep components accessible.** Use native HTML semantics wherever
    possible. For complex widgets, use UI SDK behaviors and verify
    keyboard, focus, ARIA, disabled, and RTL behavior.
15. **Do not copy UI SDK's unstyled adapter package wholesale into this
    registry.** Use UI SDK as a behavior engine and reference. Build our
    own component markup, API, styling, and composition around its
    primitives/behaviors. Only use its ready-made Svelte components as
    learning/reference examples when useful.

## Agent response protocol

At the beginning: - Inspect the repository and report what exists. -
Identify the detected Svelte, SvelteKit, Tailwind, Node, and pnpm
versions. - Identify whether this is an empty workspace or an existing
app. - List any compatibility concerns before editing.

At the end of each phase: - Summarize files created/changed. - List
commands actually run and their outcomes. - List unresolved issues and
assumptions. - State the next phase. - Do not silently skip failed
checks.

------------------------------------------------------------------------

# 1. Product vision

Build an original, polished, accessible Svelte component system with a
developer experience inspired by shadcn/ui.

The library must provide:

-   Original visual design language (not a shadcn clone).
-   Svelte 5 components written in TypeScript.
-   Tailwind CSS styling.
-   Typed, composable variants.
-   UI SDK-powered behavior for complex interactive components.
-   Copy-to-project installation through a CLI.
-   A public component registry.
-   SvelteKit documentation and live examples.
-   Consumer-owned source files that can be freely modified.
-   Theme tokens and dark mode support.
-   RTL support where relevant.
-   Clear component documentation and usage examples.

## Non-goals

Do not build these in the initial release:

-   A conventional runtime component package as the primary distribution
    method.
-   React/Vue/Angular adapters.
-   A visual drag-and-drop builder.
-   A hosted account system or paid component marketplace.
-   A generic plugin architecture.
-   Dozens of components before the foundation is proven.
-   A CLI update engine that attempts to merge arbitrary user
    modifications automatically.

The CLI itself will be published to npm. The components it installs will
be copied into the consumer's project.

------------------------------------------------------------------------

# 2. Distribution model: source-first registry

## Required consumer experience

Initialization:

``` bash
pnpm dlx @YOUR_SCOPE/cli init
```

Install individual components:

``` bash
pnpm dlx @YOUR_SCOPE/cli add button
pnpm dlx @YOUR_SCOPE/cli add input
pnpm dlx @YOUR_SCOPE/cli add dialog
pnpm dlx @YOUR_SCOPE/cli add select
```

Example component usage after installation:

``` svelte
<script lang="ts">
  import { Button } from "$lib/components/ui/button";
</script>

<Button variant="primary" size="lg">
  Continue
</Button>
```

The exact import path must be configurable during `init` and recorded in
`components.json`.

## Ownership rule

After installation, component source must live inside the consumer's
workspace, for example:

``` text
src/lib/components/ui/button/
  button.svelte
  button.variants.ts
  index.ts
```

The consumer can edit these files without modifying or forking the
original repository.

## Runtime dependencies

Copied source may depend on explicit external packages such as:

-   `@ui-sdk/core`
-   `@ui-sdk/svelte` only when genuinely needed by a component
-   `tailwind-variants`
-   `clsx` and/or `tailwind-merge` only if the chosen `cn` utility
    requires them
-   icon package only if the component explicitly uses it

Prefer native Svelte and CSS for simple components. Do not add UI SDK to
Button, Badge, Separator, or other components that do not need complex
behavior.

The consumer may need UI SDK runtime packages for copied interactive
components. This is acceptable and must be declared in registry metadata
and installed by the CLI.

Do not create a dependency on a central component runtime such as
`@YOUR_SCOPE/ui`.

------------------------------------------------------------------------

# 3. UI SDK: required role and research process

Official project: https://ui-sdk.dev/

UI SDK is a TypeScript behavior toolkit, not our design system and not
our component library. Its core provides behavior building blocks for
focus, keyboard navigation, selection, popups, dismissal, drag-and-drop,
and the ARIA attributes those interactions need.

Our architecture should use:

-   `@ui-sdk/core` for behavior definitions and primitives.
-   `@ui-sdk/svelte` / its Svelte primitive adapter only where the
    current official Svelte docs require it.
-   `definePrimitive` to define a component's behavior, state, API, and
    slots.
-   `createParts` from the documented Svelte adapter to render primitive
    slots as Svelte parts.
-   UI SDK behavior functions such as popup, roving focus, selection,
    typeahead, and dismissal when appropriate.

## Required first research task

Before implementing any UI SDK-backed component:

1.  Read the official UI SDK Svelte installation guide:
    https://ui-sdk.dev/docs/svelte/installation
2.  Read the core primitive guide:
    https://ui-sdk.dev/docs/core/kernel/define-a-primitive
3.  Read the Svelte rendering guide:
    https://ui-sdk.dev/docs/svelte/rendering
4.  Read the component-building guide:
    https://ui-sdk.dev/docs/guides/build-a-component
5.  Inspect current official component examples for Dialog, Select,
    Popover, Tabs, Menu, and Tooltip if available.
6.  Inspect installed package exports and `.d.ts` files after
    installation.
7.  Confirm the exact package versions and peer dependency requirements.
8.  Record a short `docs/architecture/ui-sdk-integration.md` describing
    the verified APIs and recommended patterns.

Install the UI SDK skill for the coding agent if supported by the
environment:

``` bash
npx skills@latest add vercel-labs/ui --skill ui-sdk
```

If this command is unavailable or unsupported in Freebuff, do not block
the project. Use the official docs and package declarations directly.

## Important UI SDK constraints

-   UI SDK is beta. Pin compatible versions; do not blindly use `latest`
    in reproducible project configuration.
-   Verify all APIs against the installed version.
-   Do not assume a React example maps directly to Svelte.
-   Keep behavior separate from visual styling.
-   Use native semantic elements when possible.
-   Keep SSR-safe calculations pure. Do not access `window`, `document`,
    or DOM elements during module initialization or server rendering.
-   Use documented element-binding/lifecycle mechanisms for DOM work.
-   Do not create a fake behavior implementation if UI SDK already
    provides the correct behavior.
-   Do not use UI SDK for simple components where native HTML is
    sufficient.
-   Test UI SDK primitives using the current official testing utilities
    if available.
-   If a UI SDK API is unclear, create a tiny isolated proof-of-concept
    before integrating it into a production component.

------------------------------------------------------------------------

# 4. Technology decisions

Use these defaults unless repository constraints require a documented
change.

  -----------------------------------------------------------------------
  Area                                Choice
  ----------------------------------- -----------------------------------
  Framework                           Svelte 5

  Application framework               SvelteKit

  Language                            TypeScript, strict mode

  Package manager                     pnpm

  Workspace                           pnpm workspaces

  Styling                             Tailwind CSS 4

  Variant engine                      `tailwind-variants`

  Interaction behavior                UI SDK

  CLI language                        TypeScript

  CLI runtime                         Node.js

  CLI command framework               Prefer a small, maintained CLI
                                      parser; avoid overengineering

  Documentation                       SvelteKit

  Component playground                Within the docs app initially

  Unit tests                          Vitest

  Browser tests                       Playwright

  Formatting/linting                  Prettier + ESLint, with Svelte
                                      support

  Registry format                     JSON metadata + source files

  Versioning                          Changesets when releases begin

  Hosting                             Static or server-hosted registry
                                      endpoints, implementation choice
                                      documented
  -----------------------------------------------------------------------

Use Tailwind CSS 4's current Vite integration for SvelteKit. Do not
introduce a Tailwind v3 configuration unless the consumer project or a
verified dependency requires it.

Check current official setup:
https://tailwindcss.com/docs/installation/using-vite

Use SvelteKit's current packaging/build guidance only for the CLI and
documentation app as applicable. The components themselves are source
files copied into consumer projects: https://svelte.dev/docs/kit

------------------------------------------------------------------------

# 5. Monorepo structure

Create a pnpm workspace with this initial structure:

``` text
project-root/
├── apps/
│   └── docs/
│       ├── src/
│       │   ├── routes/
│       │   ├── lib/
│       │   └── app.css
│       ├── static/
│       └── package.json
│
├── packages/
│   └── cli/
│       ├── src/
│       │   ├── commands/
│       │   │   ├── init.ts
│       │   │   ├── add.ts
│       │   │   └── list.ts
│       │   ├── registry/
│       │   ├── config/
│       │   ├── utils/
│       │   └── index.ts
│       ├── tests/
│       └── package.json
│
├── registry/
│   ├── registry.json
│   ├── components/
│   │   ├── button/
│   │   ├── input/
│   │   ├── badge/
│   │   ├── label/
│   │   ├── separator/
│   │   ├── dialog/
│   │   ├── popover/
│   │   ├── tooltip/
│   │   ├── tabs/
│   │   ├── dropdown-menu/
│   │   └── select/
│   ├── styles/
│   │   ├── globals.css
│   │   ├── tokens.css
│   │   └── themes.css
│   └── utils/
│
├── docs/
│   └── architecture/
│       ├── overview.md
│       ├── component-conventions.md
│       ├── styling-and-tokens.md
│       ├── ui-sdk-integration.md
│       ├── registry-format.md
│       └── decisions/
│
├── scripts/
│   ├── validate-registry.ts
│   └── build-registry.ts
│
├── pnpm-workspace.yaml
├── package.json
├── tsconfig.json
├── .gitignore
├── AGENTS.md
└── README.md
```

Do not create empty packages without a clear immediate purpose.
`registry/` is the canonical source of copied components. `apps/docs`
renders documentation/examples based on those sources. `packages/cli`
installs them.

A future playground may be a separate app only if the docs app becomes
insufficient.

------------------------------------------------------------------------

# 6. Canonical component source and dependency rules

## Source of truth

The canonical component implementation must live under `registry/`.

Documentation must not maintain a second manually copied implementation.

CLI must fetch/copy the registry's source files.

During local development, docs should import or render examples from the
canonical registry through a safe alias or a generated development
fixture. Do not duplicate source files manually.

## Component folder conventions

Simple component:

``` text
registry/components/button/
  button.svelte
  button.variants.ts
  index.ts
  registry.json
```

Complex compound component:

``` text
registry/components/dialog/
  dialog-root.svelte
  dialog-trigger.svelte
  dialog-content.svelte
  dialog-title.svelte
  dialog-description.svelte
  dialog-close.svelte
  dialog.behavior.ts
  dialog.variants.ts
  index.ts
  registry.json
```

Use fewer files when that is clearer. Do not split files solely to
satisfy a template.

## Import conventions

-   Use the consumer's configured aliases.
-   Avoid hardcoded `@/` aliases.
-   Prefer relative imports within one component folder.
-   For shared copied utilities, declare them as registry dependencies
    and copy them into the configured utils directory.
-   Avoid imports from `apps/docs`, `packages/cli`, or other
    development-only locations.
-   Every copied file must be self-contained or have an explicit
    dependency declaration.

------------------------------------------------------------------------

# 7. Design system and styling requirements

The design language must be original. Do not copy shadcn's default
appearance, colors, radii, or component styling.

Before building the component catalog, create a small visual direction
document containing:

-   Design principles.
-   Typography scale.
-   Spacing scale.
-   Radius scale.
-   Border and shadow language.
-   Motion principles.
-   Light/dark theme behavior.
-   Interaction states.
-   Density philosophy.
-   Icon sizing and alignment.

If no visual reference is supplied, use a restrained, contemporary,
premium SaaS direction as a temporary starting point. Keep the system
easy to re-skin. Do not invent a brand name or logo; use a neutral
placeholder.

## Tokens

Create semantic CSS variables, not hardcoded colors in every component.

Example naming:

``` css
:root {
  --ui-background: ...;
  --ui-foreground: ...;
  --ui-surface: ...;
  --ui-surface-foreground: ...;
  --ui-primary: ...;
  --ui-primary-foreground: ...;
  --ui-secondary: ...;
  --ui-secondary-foreground: ...;
  --ui-muted: ...;
  --ui-muted-foreground: ...;
  --ui-accent: ...;
  --ui-accent-foreground: ...;
  --ui-destructive: ...;
  --ui-border: ...;
  --ui-input: ...;
  --ui-ring: ...;

  --ui-radius-xs: ...;
  --ui-radius-sm: ...;
  --ui-radius-md: ...;
  --ui-radius-lg: ...;
  --ui-radius-xl: ...;
}
```

The exact values are a design decision. Define coherent light and dark
values and document contrast expectations.

Use logical CSS properties for RTL support. Do not assume left-to-right
layout.

## Tailwind

-   Use Tailwind CSS 4.
-   Use `tailwind-variants` for typed component variants.
-   Define shared recipes only where they genuinely reduce duplication.
-   Avoid dynamic Tailwind class construction that Tailwind cannot
    detect statically.
-   Keep classes statically discoverable in copied source.
-   Use CSS variables as semantic token values.
-   Do not force a global CSS reset into consumer projects without
    explicit consent.
-   The `init` command must integrate with the consumer's existing
    Tailwind setup rather than destructively replacing it.

## Variant conventions

Use consistent names where they make semantic sense:

-   `variant`: visual intent/appearance.
-   `size`: dimensions/density.
-   `radius`: shape, only where configurable.
-   `disabled`: interaction state.
-   `loading`: asynchronous state, where applicable.
-   `class`: consumer class extension.

Example API:

``` svelte
<Button variant="primary" size="lg">
  Save
</Button>

<Button variant="outline" size="sm">
  Cancel
</Button>

<Button variant="ghost" size="icon" aria-label="More options">
  ...
</Button>
```

Do not create a variant for every CSS property. Variants represent
meaningful design choices.

Use `defaultVariants` and `compoundVariants` where appropriate. Ensure
inferred types reach the public component props.

------------------------------------------------------------------------

# 8. Component API and Svelte conventions

Use Svelte 5 idioms:

-   `$props()` for component props.
-   `$state()` for local reactive state.
-   `$derived()` for derived values.
-   `$effect()` only for genuine side effects.
-   Snippets and `{@render ...}` for composition.
-   `onclick`, `onkeydown`, etc. for event props in current Svelte
    syntax.
-   Proper TypeScript types.
-   Native HTML attributes should be forwarded where appropriate.
-   Use `Snippet` types for renderable children when needed.

Do not make every component controlled and uncontrolled by default.
Choose the simplest API appropriate to the component.

For stateful components, support controlled and uncontrolled modes when
it is a meaningful consumer use case. Document precedence and change
callbacks clearly.

Avoid using `$effect` to mirror one state variable into another. Derive
values where possible.

## Compound component API

Prefer composable parts for complex widgets:

``` svelte
<Dialog.Root bind:open>
  <Dialog.Trigger>
    Open dialog
  </Dialog.Trigger>

  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Confirm action</Dialog.Title>
      <Dialog.Description>
        This action cannot be undone.
      </Dialog.Description>
    </Dialog.Header>

    <Dialog.Footer>
      <Button variant="outline">Cancel</Button>
      <Button variant="primary">Continue</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

The exact exported API can differ if the Svelte adapter or component
architecture suggests a better idiomatic pattern. Prioritize a stable,
understandable Svelte API over imitating React syntax.

------------------------------------------------------------------------

# 9. CLI and registry specification

## CLI commands

Implement these commands in stages:

``` bash
pnpm dlx @YOUR_SCOPE/cli init
pnpm dlx @YOUR_SCOPE/cli add button
pnpm dlx @YOUR_SCOPE/cli add dialog
pnpm dlx @YOUR_SCOPE/cli list
pnpm dlx @YOUR_SCOPE/cli add button --overwrite
```

Initial scope: - `init` - `add` - `list`

Do not implement update, diff, remove, or remote custom registries until
the basic flow is reliable.

## `components.json`

Create a configuration file in the consumer project. Example shape:

``` json
{
  "$schema": "https://YOUR_DOMAIN/components.schema.json",
  "style": "default",
  "tailwind": {
    "css": "src/app.css",
    "baseColor": "neutral"
  },
  "aliases": {
    "components": "$lib/components",
    "ui": "$lib/components/ui",
    "utils": "$lib/utils"
  },
  "registry": "https://YOUR_DOMAIN/r"
}
```

This is an illustrative schema. Define and validate the final schema
using Zod or another small validation solution.

The CLI must: - Detect the current working directory. - Detect whether
the project is SvelteKit/Svelte. - Detect or ask for the global CSS
path. - Ask for component and utility aliases if they cannot be reliably
detected. - Check whether Tailwind CSS 4 is configured. - Preserve
existing files. - Install only missing dependencies. - Create or update
`components.json`. - Add base tokens only when the user confirms or the
target file is new. - Print the files it created and dependencies it
installed.

## Registry metadata

Each registry item must describe:

-   Name.
-   Type (`registry:component`, `registry:ui`, `registry:style`, or a
    documented internal type).
-   Source files and destination-relative paths.
-   External npm dependencies.
-   Development dependencies if needed.
-   Registry dependencies (other components/utilities).
-   CSS requirements.
-   Optional environment/framework constraints.

Example:

``` json
{
  "name": "dialog",
  "type": "registry:component",
  "files": [
    {
      "path": "components/dialog/dialog-root.svelte",
      "type": "registry:component",
      "target": "components/ui/dialog/dialog-root.svelte"
    },
    {
      "path": "components/dialog/dialog.behavior.ts",
      "type": "registry:component",
      "target": "components/ui/dialog/dialog.behavior.ts"
    }
  ],
  "dependencies": [
    "@ui-sdk/core",
    "@ui-sdk/svelte"
  ],
  "registryDependencies": [
    "button"
  ]
}
```

This example is illustrative. Determine the real dependencies for each
component. Do not declare both UI SDK packages if only one is required.

## CLI safety

-   Never overwrite an existing file without explicit confirmation or
    `--overwrite`.
-   `--overwrite` must clearly warn that local modifications may be
    lost.
-   Resolve all paths inside the project root; prevent path traversal.
-   Validate registry responses and file hashes/content types where
    appropriate.
-   Handle network failures and invalid component names clearly.
-   Show a dry-run/preview option if it can be implemented simply.
-   Do not execute arbitrary scripts from registry content.
-   Do not silently edit `package.json` or global CSS.
-   Use atomic writes where practical.
-   Add CLI integration tests using temporary fixture projects.

## Registry hosting

Start with local registry files for development. Then implement a build
script that emits static JSON endpoints and source files in a deployable
structure such as:

``` text
r/
  button.json
  dialog.json
  select.json
  styles.json
```

The CLI should support a configurable registry base URL from
`components.json`.

Do not make a database or hosted backend for the registry in v1.

------------------------------------------------------------------------

# 10. Documentation application

Build a SvelteKit documentation site with:

-   Overview / introduction.
-   Installation guide.
-   CLI guide.
-   Theming guide.
-   Component catalog.
-   Component detail pages.
-   Live examples.
-   Copyable installation commands.
-   Copyable Svelte examples.
-   Props/variants tables.
-   Keyboard interaction documentation for complex widgets.
-   Accessibility notes.
-   Light/dark preview.
-   Mobile responsive layout.

The docs must demonstrate the actual canonical registry source. Avoid
maintaining a separate implementation solely for demos.

Each component page should include:

1.  What the component does.
2.  Installation command.
3.  Basic usage.
4.  Variants and sizes.
5.  API/props.
6.  Composition examples.
7.  Keyboard behavior (if interactive).
8.  Accessibility notes.
9.  Customization examples.
10. Known limitations.

Do not spend time polishing the docs website before the first components
work.

------------------------------------------------------------------------

# 11. Initial component roadmap

Build in this order.

## Tier 1: simple primitives

These establish styling, variants, API conventions, and basic
documentation.

1.  Button
2.  Input
3.  Label
4.  Textarea
5.  Badge
6.  Separator
7.  Spinner
8.  Checkbox
9.  Switch

Requirements: - No unnecessary UI SDK dependency. - Typed variants. -
Disabled and focus-visible states. - Correct native semantics. -
Responsive sizing. - Theme token usage. - Keyboard behavior inherited
from native elements where possible.

## Tier 2: complex interactive components

Use UI SDK behaviors where they match the interaction pattern.

1.  Dialog
2.  Popover
3.  Tooltip
4.  Tabs
5.  Dropdown Menu
6.  Select
7.  Accordion
8.  Combobox

For each component: - Research the correct ARIA pattern. - Identify the
exact UI SDK behaviors required. - Verify Svelte adapter APIs. -
Implement a minimal proof of concept. - Build the styled component
parts. - Add keyboard and focus tests. - Add controlled/uncontrolled
behavior when appropriate. - Add RTL coverage where relevant.

## Tier 3: advanced components

Only after the registry and component patterns are stable:

-   Calendar
-   Date Picker
-   Command
-   Multi Select
-   Toast
-   Slider
-   Data Table
-   Pagination
-   Resizable Panels
-   Navigation Menu

Do not build these before Tier 1 and Tier 2 acceptance criteria are met.

------------------------------------------------------------------------

# 12. Testing and quality requirements

## Unit tests

Use Vitest for: - Variant utility behavior. - Registry schema
validation. - Dependency graph resolution. - CLI path/config helpers. -
Component-independent utility functions.

## Browser tests

Use Playwright for: - Click and keyboard interactions. - Focus movement
and restoration. - Escape dismissal. - Outside-click behavior. -
Disabled states. - Controlled/uncontrolled behavior. - Dark theme. -
RTL. - Mobile layout. - SSR and hydration behavior where applicable.

## Accessibility

For interactive widgets: - Use the correct WAI-ARIA role and pattern. -
Ensure all actions can be performed by keyboard. - Ensure focus is
visible. - Ensure focus is restored after popup/dialog dismissal when
appropriate. - Ensure labels and descriptions are connected. - Ensure
disabled and selected states are exposed correctly. - Test
screen-reader-relevant attributes. - Avoid ARIA when native HTML
semantics already provide the behavior.

## Build and installation tests

A component is not complete just because it works in the docs app.

For each release candidate: 1. Build the registry. 2. Run the CLI
against a fresh SvelteKit fixture. 3. Install a simple component. 4.
Install a complex UI SDK-backed component. 5. Install a component with
registry dependencies. 6. Run Svelte type checking. 7. Run the consumer
fixture build. 8. Run browser tests.

------------------------------------------------------------------------

# 13. Phase-by-phase execution plan

Do not skip phases. Each phase has a concrete deliverable and acceptance
criteria.

## Phase 0 --- Workspace reconnaissance and compatibility

Tasks: - Inspect the current directory and git status. - Inspect
existing package manifests. - Check Node, pnpm, Svelte, SvelteKit, and
Tailwind versions. - Confirm whether the workspace is empty or already
contains a project. - Check Freebuff/agent environment constraints only
if they affect execution. - Read current UI SDK documentation and
install the UI SDK skill if possible. - Create
`docs/architecture/overview.md`. - Create
`docs/architecture/ui-sdk-integration.md`. - Create `AGENTS.md`
containing project-specific engineering rules.

Acceptance: - No existing work overwritten. - Compatibility report
written. - UI SDK APIs verified against current docs/package types. -
Initial architecture documented.

## Phase 1 --- Monorepo foundation

Tasks: - Initialize pnpm workspace. - Add root scripts. - Configure
strict TypeScript. - Configure formatting and linting. - Scaffold
SvelteKit docs app. - Configure Tailwind CSS 4 using the Vite plugin. -
Add Vitest and Playwright foundations. - Create registry directories. -
Add a minimal docs landing page. - Confirm workspace commands work.

Acceptance: - `pnpm install` succeeds. - `pnpm check` succeeds. -
`pnpm build` succeeds for configured workspaces. - Docs app runs
locally. - Tailwind utility styles render.

## Phase 2 --- Design tokens and visual foundation

Tasks: - Define the original design direction. - Create semantic light
theme tokens. - Create dark theme tokens. - Define typography, spacing,
radii, shadows, and motion conventions. - Add global CSS that does not
impose a destructive reset. - Define focus-visible, disabled, and
reduced-motion conventions. - Add a theme preview page in docs.

Acceptance: - Light and dark themes work. - Components can consume
semantic tokens. - RTL-friendly logical properties are documented. -
Theme can be overridden by a consumer.

## Phase 3 --- Variant system and first simple components

Tasks: - Add and verify `tailwind-variants`. - Create a small `cn`
helper only if needed. - Define component variant conventions. -
Implement Button. - Implement Input. - Implement Label. - Implement
Badge. - Implement Separator. - Add examples and component tests.

Acceptance: - Button has at least four meaningful visual variants and
four sizes. - Input supports disabled, invalid, and focus-visible
states. - Public prop types are inferred correctly. - Components use
tokens, not hardcoded theme colors. - Components work in a consumer
fixture.

## Phase 4 --- Registry schema and local installer

Tasks: - Define registry item schema. - Define component file manifest
format. - Implement registry validation. - Implement dependency graph
resolution. - Implement safe file copying. - Implement CLI `init`. -
Implement CLI `add`. - Implement CLI `list`. - Add a temporary local
registry source. - Add fixture-project integration tests.

Acceptance: - `init` creates a valid `components.json`. - `add button`
copies the correct source files. - Registry dependencies are installed
in the correct order. - External dependencies are added to the consumer
project. - Existing files are never silently overwritten. - Path
traversal is prevented. - A fresh SvelteKit fixture type-checks after
installation.

## Phase 5 --- UI SDK integration and complex components

Tasks: - Verify exact UI SDK packages and versions. - Create a small UI
SDK Svelte proof of concept. - Document behavior composition
conventions. - Implement Dialog. - Implement Popover. - Implement
Tabs. - Implement Dropdown Menu. - Implement Select. - Add accessibility
and keyboard tests. - Add each component to registry metadata.

Acceptance: - No guessed UI SDK API. - Keyboard interactions work. -
Focus management is correct. - SSR does not access browser globals
prematurely. - Consumer installation works from registry. - Required
dependencies are accurately declared.

## Phase 6 --- Documentation

Tasks: - Build navigation and component index. - Add installation and
theming guides. - Add component detail pages. - Render live examples
using canonical source. - Add copyable code and CLI commands. - Document
variants, props, keyboard behavior, and accessibility. - Add responsive
navigation and dark theme.

Acceptance: - Every released component has a documentation page. -
Examples match the actual installed source. - Installation instructions
work in a fresh project. - Mobile documentation is usable.

## Phase 7 --- Hosted registry and CLI release

Tasks: - Generate static registry output. - Host JSON metadata and
source files. - Configure registry URL. - Build CLI for npm
distribution. - Configure package metadata, executable bin, and
version. - Add release checks. - Publish a prerelease only after fixture
validation.

Acceptance: - `pnpm dlx @YOUR_SCOPE/cli init` works in a clean SvelteKit
app. - `pnpm dlx @YOUR_SCOPE/cli add button` works. - Complex component
installation works. - Registry URLs are stable. - CLI handles network
and validation errors.

## Phase 8 --- Release hardening

Tasks: - Review public APIs for consistency. - Verify all dependencies
and licenses. - Verify package and registry versioning strategy. - Test
installation on a second machine/environment if available. - Write
README and contribution guide. - Add changelog/release workflow. -
Document known limitations.

Acceptance: - A new user can install, configure, add components, and
customize them using only the documentation. - No undocumented manual
steps are required. - No known critical accessibility, build, or
installation failures remain.

------------------------------------------------------------------------

# 14. Definition of done for every component

A component is not considered finished until all applicable items are
complete:

-   [ ] API and intended use are documented.
-   [ ] Props have explicit TypeScript types.
-   [ ] Variant types are inferred correctly.
-   [ ] Default variants are defined where appropriate.
-   [ ] Compound variants are tested where used.
-   [ ] Semantic HTML is used.
-   [ ] UI SDK behavior is used where appropriate and verified.
-   [ ] Keyboard behavior is tested.
-   [ ] Focus behavior is tested.
-   [ ] Disabled/invalid/selected states are correct.
-   [ ] Light and dark themes work.
-   [ ] RTL is checked where relevant.
-   [ ] Reduced-motion preference is respected where relevant.
-   [ ] SSR and hydration are checked for interactive components.
-   [ ] Registry metadata is complete.
-   [ ] External dependencies are declared.
-   [ ] Registry dependencies are declared.
-   [ ] CLI installation is tested in a clean fixture.
-   [ ] Documentation example is accurate.

------------------------------------------------------------------------

# 15. Naming and package placeholders

Use these placeholders until the owner chooses a final name:

-   CLI npm package: `@YOUR_SCOPE/cli`
-   Registry host: `https://YOUR_DOMAIN`
-   CLI executable: `your-ui`
-   Consumer config: `components.json`
-   Consumer component directory: `$lib/components/ui`
-   Consumer utility directory: `$lib/utils`

Do not invent or publish a real package name, domain, logo, or npm
scope. Keep placeholders centralized and easy to replace.

If a package name is required for local development, use a clearly
temporary private workspace name and document it.

------------------------------------------------------------------------

# 16. Required project documentation

Create and maintain:

``` text
AGENTS.md
README.md
docs/
  architecture/
    overview.md
    component-conventions.md
    styling-and-tokens.md
    ui-sdk-integration.md
    registry-format.md
    decisions/
  development/
    setup.md
    testing.md
    release.md
```

`AGENTS.md` must be concise enough for an agent to read regularly. It
should link to the detailed architecture documents rather than
duplicating the entire specification.

For every complex component, create a short design note before
implementation:

``` text
docs/components/<component-name>.md
```

Include: - Component purpose. - Parts/anatomy. - Public API. - State
model. - Controlled/uncontrolled rules. - UI SDK behaviors used. -
Keyboard interaction. - Accessibility pattern. - Styling slots and
variants. - Tests required.

------------------------------------------------------------------------

# 17. First task to execute now

Do not attempt all eight phases in one response.

Start with **Phase 0 --- Workspace reconnaissance and compatibility**.

Your first response must contain:

1.  A concise report of the current workspace.
2.  Detected toolchain versions.
3.  Compatibility findings for Svelte 5, Tailwind CSS 4, and UI SDK.
4.  The current UI SDK Svelte installation and primitive-rendering
    approach, based on verified documentation.
5.  A proposed initial file tree adapted to the actual workspace.
6.  Any blockers that require owner input.

Then implement Phase 0 documentation files only.

After Phase 0, proceed to Phase 1 unless a real blocker requires
approval.

**Do not jump directly into implementing all components.** The priority
is to establish a reliable foundation and prove the first component can
be installed into a separate SvelteKit project.

------------------------------------------------------------------------

# 18. Official references

Use these as starting points and verify they remain current:

## UI SDK

-   Svelte installation: https://ui-sdk.dev/docs/svelte/installation
-   Svelte rendering primitives:
    https://ui-sdk.dev/docs/svelte/rendering
-   Build a component: https://ui-sdk.dev/docs/guides/build-a-component
-   Core primitive definition:
    https://ui-sdk.dev/docs/core/kernel/define-a-primitive
-   UI SDK repository and agent guidance:
    https://github.com/vercel-labs/ui

## Svelte

-   Svelte documentation: https://svelte.dev/docs
-   SvelteKit documentation: https://svelte.dev/docs/kit

## Tailwind

-   Tailwind CSS 4 with Vite:
    https://tailwindcss.com/docs/installation/using-vite
-   Source detection:
    https://tailwindcss.com/docs/detecting-classes-in-source-files

## Registry / source-first inspiration

-   shadcn registry: https://ui.shadcn.com/docs/registry
-   shadcn CLI: https://ui.shadcn.com/docs/cli

## Testing

-   Vitest: https://vitest.dev/
-   Playwright: https://playwright.dev/

------------------------------------------------------------------------

# Final instruction

Build this as a maintainable open-source developer tool, not as a
one-off demo.

Prioritize: 1. Correct architecture. 2. Correct Svelte 5 implementation.
3. Verified UI SDK behavior. 4. Excellent component API and
accessibility. 5. Original and coherent visual design. 6. Reliable
source-copy installation. 7. Clear documentation.

Move incrementally, inspect your work, run real checks, and report
evidence. When uncertain, consult the official docs and installed types
instead of guessing.
