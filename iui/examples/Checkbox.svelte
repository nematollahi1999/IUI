<script lang="ts">
  import { Checkbox, CheckboxGroup } from "$lib/components/ui/checkbox"
</script>

<div class="d-row" style="align-items:flex-start;gap:40px">
  <CheckboxGroup aria-label="Backups" defaultValue={["daily"]} allValues={["daily", "weekly"]}>
    <label><Checkbox parent />All backups</label>
    <label style="margin-inline-start:26px"><Checkbox value="daily" />Daily</label>
    <label style="margin-inline-start:26px"><Checkbox value="weekly" />Weekly</label>
  </CheckboxGroup>
  <div class="d-stack" style="gap:8px">
    <label><Checkbox tone="neutral" defaultChecked />Neutral tone</label>
    <label><Checkbox disabled defaultChecked />Disabled</label>
    <label><Checkbox disabled />Disabled, off</label>
  </div>
</div>
