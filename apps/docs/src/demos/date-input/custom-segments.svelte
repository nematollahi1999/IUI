<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { DateInput, DateInputSegment } from '#registry/components/date-input/index.ts';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
</script>

<Field>
	<FieldLabel>Start date</FieldLabel>
	<DateInput defaultValue="2026-11-02">
		{#snippet children(state)}
			{#each state.segments as segment (segment.key)}
				{#if segment.editable}
					<DateInputSegment {segment} />
				{:else}
					<DateInputSegment {segment}>–</DateInputSegment>
				{/if}
			{/each}
		{/snippet}
	</DateInput>
</Field>
