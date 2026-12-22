<script lang="ts">
  import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "$lib/components/ui/drawer"
  import { Switch } from "$lib/components/ui/switch"
</script>

<Drawer defaultOpen><DrawerTrigger data-variant="secondary">Filters</DrawerTrigger><DrawerContent><div><DrawerTitle>Filters</DrawerTitle><DrawerDescription>Narrow the server list.</DrawerDescription></div><label><Switch defaultChecked />Only online</label><div class="iui-dialog-actions"><DrawerClose data-variant="outline">Reset</DrawerClose><DrawerClose data-variant="primary">Show 8 servers</DrawerClose></div></DrawerContent></Drawer>
