<script lang="ts">
	import { Tree, TreeItems } from '#registry/components/tree/index.ts';
	const items = [
		{ value: 'src', label: 'src', children: [{ value: 'index', label: 'index.ts' }] },
		{ value: 'package', label: 'package.json' }
	];
</script>

<Tree {items} aria-label="Project files" defaultExpanded={['src']}>
	<TreeItems {items} />
</Tree>
