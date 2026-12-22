<script lang="ts">
  import { CalendarMonth, DatePicker, DatePickerContent, DatePickerInput, DatePickerTrigger } from "$lib/components/ui/date-picker"
  import { Icon } from "$lib/components/ui/icon"
</script>

<DatePicker defaultValue="2026-12-22" defaultOpen>
  <div><DatePickerInput aria-label="Due date" /><DatePickerTrigger><Icon name="calendar" /></DatePickerTrigger></div>
  <DatePickerContent><CalendarMonth /></DatePickerContent>
</DatePicker>
