<script lang="ts">
	import { Rating, RatingItem } from '#registry/components/rating/index.ts';
</script>

<div class="d-row" style="gap:24px">
	<Rating aria-label="Rating" defaultValue={3}><RatingItem /></Rating><Rating
		aria-label="Average"
		defaultValue={4.5}
		step={0.5}
		readOnly
	>
		<RatingItem />
	</Rating>
</div>
