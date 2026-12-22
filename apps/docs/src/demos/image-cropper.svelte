<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		ImageCropper,
		ImageCropperHandle,
		ImageCropperImage,
		ImageCropperSelection,
		ImageCropperViewport
	} from '#registry/components/image-cropper/index.ts';

	const src = '/cover.svg';
</script>

<ImageCropper aria-label="Cover photo" {src} aspectRatio={3}>
	<ImageCropperViewport>
		<ImageCropperImage alt="Your cover photo" />
		<ImageCropperSelection />
		<ImageCropperHandle position="nw" />
		<ImageCropperHandle position="se" />
	</ImageCropperViewport>
</ImageCropper>
