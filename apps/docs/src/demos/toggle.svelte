<script lang="ts">
	import { Toggle, ToggleGroup, ToggleIcon } from '#registry/components/toggle/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';
</script>

<div class="d-row">
	<Toggle aria-label="Star" defaultPressed>
		<ToggleIcon data-variant="fill"><Icon name="star" /></ToggleIcon>
	</Toggle>
	<Toggle><Icon name="bell" />Notify me</Toggle>
	<ToggleGroup multiple aria-label="Text style" defaultValue={['bold']}>
		<Toggle value="bold" aria-label="Bold"><ToggleIcon><Icon name="bold" /></ToggleIcon></Toggle>
		<Toggle value="italic" aria-label="Italic">
			<ToggleIcon><Icon name="italic" /></ToggleIcon>
		</Toggle>
		<Toggle value="underline" aria-label="Underline">
			<ToggleIcon><Icon name="underline" /></ToggleIcon>
		</Toggle>
	</ToggleGroup>
</div>
