# 0008 — Tooltip, Accordion, and Combobox

Date: 2026-12-19
Status: accepted

## Context

Phase 5 completed Dialog, Popover, Tabs, Dropdown Menu, and Select. This
change finishes the remaining Tier 2 components from the UI SDK roadmap:
Tooltip, Accordion, and Combobox. The registry stays source-first and keeps
its own markup, API, styling, and accessibility conventions. UI SDK remains
the behavior engine only.

## Decisions

1. **Components delivered.** Tooltip, Accordion, and Combobox. Accordion uses
   only base schema slots (`root`, `item`, `header`, `trigger`, `panel`).
   Tooltip and Combobox need optional feature parts from
   `@ui-sdk/core/renderer`.
2. **Feature parts.** UI SDK feature slots are not part of the base slot
   schema. The wrapper components for `TooltipArrow`, `TooltipShortcut`,
   `ComboboxTrigger`, `ComboboxClear`, `ComboboxEmpty`, and
   `ComboboxItemIndicator` call `instance.use(feature)` on the instance handle
   from context, then bind the slot with `usePart` and render with `Part`. This
   mirrors the UI SDK Svelte components and keeps the behavior in UI SDK.
3. **Combobox item key context.** `ComboboxItemIndicator` needs the item's
   key. `combobox-item.svelte` sets an internal context (`combobox-context.ts`)
   with the key from `api.internal.keyOf(value)`, as the UI SDK item component
   does for its own indicator. This is internal context, not a public API.
4. **Combobox scope.** Single selection only. The wrapper exposes the base
   combobox parts plus trigger, clear, empty, and item indicator. Multiple
   selection, chips, async results, create option, value display, item text
   highlighting, and form hidden inputs are not exposed. Select continues to
   cover hidden form input submission.
5. **Tooltip scope.** Base root, trigger, and content plus arrow and shortcut
   features. Tooltip opens on keyboard focus and hover only; tests use real
   keyboard focus because UI SDK tracks input modality.
6. **Dependencies.** Tooltip and Combobox declare `button` as a registry
   dependency because their triggers and clear button reuse
   `buttonVariants`. Accordion has no registry dependencies. All three declare
   `@ui-sdk/core`, `@ui-sdk/svelte`, and `tailwind-variants`.
7. **Registry metadata.** The manifest now has 14 items and 94 files. Stories,
   docs examples, browser tests, and design notes were added for all three
   components.
8. **Verification.** `pnpm check` passed with 0 errors and 0 warnings for docs
   and Storybook, and the registry validates with 14 items and 94 files.
   `pnpm lint` passed. Unit tests passed: docs 12, CLI 31, including the
   consumer fixture that installs and type-checks all components. Browser
   tests passed: 15 tests in local Chrome, including Tooltip keyboard opening,
   shortcut text, Escape close, and focus return; Accordion default open item,
   panel switching, and keyboard toggle; Combobox filtering, keyboard
   selection, bound value update, and closing. `pnpm build` and
   `pnpm build:registry` succeeded.

## Consequences

- All planned Tier 2 components are now in the registry. Remaining roadmap
  components are Tier 1 primitives (Textarea, Spinner, Checkbox, Switch) and
  optional UI SDK features listed in the component design notes.
- Feature wrappers depend on `@ui-sdk/core/renderer` exports and the
  `instance.use` contract. Re-check them when upgrading the pinned UI SDK
  version.
- Consumers still need the manual `@ui-sdk/core/layer.css` import and the
  SvelteKit `ssr.noExternal: ['@ui-sdk/svelte']` setting.
- The next phase is Phase 6 (documentation site), followed by hosting, CLI
  release, and hardening.
