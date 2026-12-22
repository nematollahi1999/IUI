<script lang="ts">
  import { PasswordInput, PasswordInputControl, PasswordInputToggle } from "@ui-sdk/svelte/password-input"
  import type { ComponentProps } from "svelte"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { toggleLabel = "Show password", ...rest }: ComponentProps<typeof PasswordInputControl> & { toggleLabel?: string } = $props()
</script>

<PasswordInput>
  <PasswordInputControl {...rest} />
  <PasswordInputToggle aria-label={toggleLabel}>
    {#snippet children(state)}<Icon name={state.visible ? "eye-off" : "eye"} />{/snippet}
  </PasswordInputToggle>
</PasswordInput>
