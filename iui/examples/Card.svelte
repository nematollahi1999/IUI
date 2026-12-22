<script lang="ts">
  import { Card } from "$lib/components/ui/card"
  import { Badge } from "$lib/components/ui/badge"
  import { Button } from "$lib/components/ui/button"
</script>

<div class="d-w"><Card>
  <header><h3>web-01</h3><Badge variant="success">Online</Badge></header>
  <p>Frankfurt, 4 vCPU, 8 GB memory. Last deploy 12 minutes ago.</p>
  <div class="d-row"><Button size="sm" variant="outline">Open logs</Button><Button size="sm" variant="ghost">Restart</Button></div>
</Card></div>
