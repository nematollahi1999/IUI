<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { StarIcon } from '@lucide/svelte';
	import { Rating, RatingItem } from '#registry/components/rating/index.ts';
</script>

<Rating aria-label="Rating" defaultValue={3}>
	<RatingItem>
		<StarIcon aria-hidden="true" />
	</RatingItem>
</Rating>
