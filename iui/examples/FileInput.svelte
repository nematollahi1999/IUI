<script lang="ts">
  import { FileInput, FileInputDropzone, FileInputItem, FileInputItemRemove, FileInputList, FileInputTrigger, formatFileSize } from "$lib/components/ui/file-input"
  import { Icon } from "$lib/components/ui/icon"
</script>

<FileInput multiple>
  <FileInputDropzone><Icon name="upload" /><p>Drop files here</p><p>PNG, SVG or PDF, up to 10 MB each</p><FileInputTrigger data-variant="outline" data-size="sm">Browse files</FileInputTrigger></FileInputDropzone>
  <FileInputList aria-label="Files"><FileInputItem>{#snippet children(state)}<Icon name="file" /><span>{state.file.name}</span><span>{formatFileSize(state.file.size)}</span><FileInputItemRemove><Icon name="x" /></FileInputItemRemove>{/snippet}</FileInputItem></FileInputList>
</FileInput>
