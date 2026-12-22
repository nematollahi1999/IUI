<script lang="ts">
	import {
		Timeline,
		TimelineConnector,
		TimelineDescription,
		TimelineItem,
		TimelineMarker,
		TimelineTitle
	} from '#registry/components/timeline/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';

	const steps = [
		{ t: 'Build', d: 'Finished in 42 s', s: 'complete' },
		{ t: 'Test', d: '318 passed', s: 'complete' },
		{ t: 'Deploy', d: '2 of 3 servers', s: 'current' },
		{ t: 'Verify', d: 'Runs after deploy', s: 'upcoming' }
	] as const;
</script>

<Timeline aria-label="Deploy">
	{#each steps as s (s.t)}<TimelineItem value={s.t} status={s.s}>
			<TimelineMarker>
				{#if s.s === 'complete'}<Icon name="check" />{/if}
			</TimelineMarker><TimelineConnector /><TimelineTitle>
				{s.t}
			</TimelineTitle><TimelineDescription>{s.d}</TimelineDescription>
		</TimelineItem>{/each}
</Timeline>
