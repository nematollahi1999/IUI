<script lang="ts">
	import {
		CalendarMonth,
		DatePicker,
		DatePickerContent,
		DatePickerInput,
		DatePickerTrigger
	} from '#registry/components/date-picker/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';
</script>

<DatePicker defaultValue="2026-12-22">
	<div>
		<DatePickerInput aria-label="Due date" /><DatePickerTrigger>
			<Icon name="calendar" />
		</DatePickerTrigger>
	</div>
	<DatePickerContent><CalendarMonth /></DatePickerContent>
</DatePicker>
