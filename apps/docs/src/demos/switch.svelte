<script lang="ts">
	import { Switch } from '#registry/components/switch/index.ts';
</script>

<div class="d-row" style="gap:24px">
	<label><Switch defaultChecked />Auto deploy</label><label><Switch />Maintenance</label><label>
		<Switch tone="neutral" defaultChecked />Neutral
	</label><label><Switch disabled />Disabled</label>
</div>
