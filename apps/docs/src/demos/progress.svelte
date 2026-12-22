<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Progress,
		ProgressIndicator,
		ProgressLabel,
		ProgressTrack,
		ProgressValue
	} from '#registry/components/progress/index.ts';
</script>

<Progress value={40}>
	<ProgressLabel>Uploading</ProgressLabel>
	<ProgressValue />
	<ProgressTrack>
		<ProgressIndicator />
	</ProgressTrack>
</Progress>
