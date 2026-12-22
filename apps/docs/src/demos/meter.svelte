<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Meter,
		MeterIndicator,
		MeterLabel,
		MeterTrack,
		MeterValue
	} from '#registry/components/meter/index.ts';
</script>

<Meter value={40}>
	<MeterLabel>Storage used</MeterLabel>
	<MeterValue />
	<MeterTrack>
		<MeterIndicator />
	</MeterTrack>
</Meter>
