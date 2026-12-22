<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		DatePicker,
		DatePickerContent,
		DatePickerHint,
		DatePickerInput,
		DatePickerTrigger
	} from '#registry/components/date-picker/index.ts';
</script>

<DatePicker defaultValue="2026-10-16">
	<DatePickerInput aria-label="Due date" />
	<DatePickerTrigger aria-label="Choose date" />
	<DatePickerHint />
	<DatePickerContent />
</DatePicker>
