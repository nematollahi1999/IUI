<script lang="ts">
	import {
		CalendarDay,
		CalendarGrid,
		CalendarHeading,
		CalendarNext,
		CalendarPrevious,
		CalendarWeekday,
		CalendarWeekdays,
		CalendarWeeks
	} from '@ui-sdk/svelte/date-picker';
	import Icon from '../icon/icon.svelte';

	// One month with its previous and next buttons.
</script>

<div>
	<CalendarPrevious><Icon name="chevron-left" mirror /></CalendarPrevious>
	<CalendarHeading />
	<CalendarNext><Icon name="chevron-right" mirror /></CalendarNext>
</div>
<CalendarGrid>
	<CalendarWeekdays>
		{#snippet children(index)}<CalendarWeekday {index} />{/snippet}
	</CalendarWeekdays>
	<CalendarWeeks>
		{#snippet children(cell)}<CalendarDay value={cell.date} />{/snippet}
	</CalendarWeeks>
</CalendarGrid>
