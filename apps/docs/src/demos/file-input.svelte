<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { XIcon } from '@lucide/svelte';
	import {
		FileInput,
		FileInputDropzone,
		FileInputItem,
		FileInputItemRemove,
		FileInputList,
		FileInputTrigger,
		formatFileSize
	} from '#registry/components/file-input/index.ts';
</script>

<FileInput name="attachments" multiple>
	<FileInputDropzone>
		<p>Drag and drop files here</p>
		<FileInputTrigger>Browse Files</FileInputTrigger>
	</FileInputDropzone>
	<FileInputList aria-label="Files">
		<FileInputItem>
			{#snippet children({ file })}
				<span>{file.name}</span>
				<span>{formatFileSize(file.size)}</span>
				<FileInputItemRemove>
					<XIcon aria-hidden="true" />
				</FileInputItemRemove>
			{/snippet}
		</FileInputItem>
	</FileInputList>
</FileInput>
