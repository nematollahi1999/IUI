<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Calendar,
		CalendarDay,
		CalendarGrid,
		CalendarHeading,
		CalendarNext,
		CalendarPrevious,
		CalendarWeekday,
		CalendarWeekdays,
		CalendarWeeks
	} from '#registry/components/calendar/index.ts';
</script>

<Calendar defaultValue="2026-10-16">
	<CalendarPrevious />
	<CalendarHeading />
	<CalendarNext />
	<CalendarGrid>
		<CalendarWeekdays>
			{#snippet children(index)}
				<CalendarWeekday {index} />
			{/snippet}
		</CalendarWeekdays>
		<CalendarWeeks>
			{#snippet children(cell)}
				<CalendarDay value={cell.date} />
			{/snippet}
		</CalendarWeeks>
	</CalendarGrid>
</Calendar>
