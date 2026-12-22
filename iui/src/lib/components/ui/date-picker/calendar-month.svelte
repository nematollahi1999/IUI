<script lang="ts">
  import { CalendarDay, CalendarGrid, CalendarHeading, CalendarNext, CalendarPrevious, CalendarWeekday, CalendarWeekdays, CalendarWeeks } from "@ui-sdk/svelte/date-picker"
  import Icon from "$lib/components/ui/icon/icon.svelte"
</script>

<div>
  <CalendarPrevious><Icon name="chevron-left" /></CalendarPrevious>
  <CalendarHeading />
  <CalendarNext><Icon name="chevron-right" /></CalendarNext>
</div>
<CalendarGrid>
  <CalendarWeekdays>{#snippet children(index)}<CalendarWeekday {index} />{/snippet}</CalendarWeekdays>
  <CalendarWeeks>{#snippet children(cell)}<CalendarDay value={cell.date} />{/snippet}</CalendarWeeks>
</CalendarGrid>
