<script lang="ts">
  import { Toaster, toast } from "$lib/components/ui/toast"
  import { Button } from "$lib/components/ui/button"

  import { onMount } from "svelte"
  onMount(() => {
    toast.success("Server added", { description: "web-03 is live in Frankfurt.", duration: Infinity })
  })
</script>

<div class="d-row"><Button variant="outline" onclick={() => { toast.success("Server added") }}>Success</Button><Button variant="outline" onclick={() => { toast.error("Deploy failed", { description: "Port 3000 is already in use." }) }}>Error</Button><Button variant="outline" onclick={() => { toast("Server renamed", { action: { label: "Undo", onAction: () => {} } }) }}>With action</Button></div><Toaster />
