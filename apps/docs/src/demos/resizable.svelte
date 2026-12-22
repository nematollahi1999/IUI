<script lang="ts">
	import {
		Resizable,
		ResizableHandle,
		ResizablePanel
	} from '#registry/components/resizable/index.ts';
</script>

<Resizable>
	<ResizablePanel defaultSize={32} minSize={20}>
		<strong style="font-weight:600">Servers</strong>
		<div class="d-muted">3 online</div>
	</ResizablePanel><ResizableHandle aria-label="Resize list" /><ResizablePanel
		defaultSize={68}
		minSize={40}
	>
		<strong style="font-weight:600">web-01</strong>
		<div class="d-muted">Drag the divider or use the arrow keys.</div>
	</ResizablePanel>
</Resizable>
