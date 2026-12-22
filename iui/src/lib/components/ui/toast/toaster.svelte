<script lang="ts">
  import { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle, toast } from "@ui-sdk/svelte/toast"
  import type { ComponentProps } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { toaster = toast, ...rest }: Partial<WithoutChildren<ComponentProps<typeof ToastRegion>>> = $props()
</script>

<ToastRegion {toaster} {...rest}>
  <Toast>
    <Icon name="success" data-show="success" />
    <Icon name="info" data-show="info" />
    <Icon name="warning" data-show="warning" />
    <Icon name="error" data-show="error" />
    <Icon name="spinner" data-show="loading" />
    <ToastTitle />
    <ToastAction data-variant="secondary" />
    <ToastClose aria-label="Dismiss"><Icon name="x" /></ToastClose>
    <ToastDescription />
  </Toast>
</ToastRegion>
