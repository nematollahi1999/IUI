<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Resizable,
		ResizableHandle,
		ResizablePanel
	} from '#registry/components/resizable/index.ts';
</script>

<Resizable>
	<ResizablePanel defaultSize={30}>Files</ResizablePanel>
	<ResizableHandle aria-label="Resize files" />
	<ResizablePanel>Editor</ResizablePanel>
</Resizable>
