<script lang="ts">
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import { TimeInput, TimeInputSegment } from '#registry/components/time-input/index.ts';
</script>

<Field>
	<FieldLabel>Meeting time</FieldLabel>
	<TimeInput defaultValue="09:30">
		{#snippet children(state)}
			{#each state.segments as segment (segment.key)}
				<TimeInputSegment {segment} />
			{/each}
		{/snippet}
	</TimeInput>
</Field>
