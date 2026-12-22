<script lang="ts">
	import {
		ImageCropper,
		ImageCropperGrid,
		ImageCropperHandle,
		ImageCropperImage,
		ImageCropperSelection,
		ImageCropperViewport
	} from '#registry/components/image-cropper/index.ts';

	const photo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#B7D7F3"/><circle cx="470" cy="120" r="48" fill="#FFB800"/><path d="M0 300q160-120 320-30t320-50v200H0z" fill="#2BAA89"/><path d="M0 360q180-90 340-20t300-30v110H0z" fill="#1A7359"/></svg>')}`;
</script>

<div class="d-w">
	<ImageCropper aria-label="Photo" src={photo} aspectRatio={1} minWidth={64} minHeight={64}>
		<ImageCropperViewport>
			<ImageCropperImage alt="Hills" /><ImageCropperSelection>
				<ImageCropperGrid />
			</ImageCropperSelection>{#each ['nw', 'ne', 'se', 'sw'] as const as p (p)}<ImageCropperHandle
					position={p}
				/>{/each}
		</ImageCropperViewport>
	</ImageCropper>
</div>
