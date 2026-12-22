<script lang="ts">
	import {
		Tree,
		TreeGroup,
		TreeItem,
		TreeItemIndicator,
		TreeItemLabel
	} from '#registry/components/tree/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';

	type Node = { v: string; l: string; c?: Node[] };
	const files: Node[] = [
		{
			v: 'src',
			l: 'src',
			c: [
				{
					v: 'lib',
					l: 'lib',
					c: [
						{ v: 'button', l: 'button.svelte' },
						{ v: 'badge', l: 'badge.svelte' }
					]
				},
				{ v: 'routes', l: 'routes', c: [{ v: 'page', l: '+page.svelte' }] }
			]
		},
		{ v: 'readme', l: 'README.md' }
	];
</script>

{#snippet items(nodes: Node[])}{#each nodes as n (n.v)}<TreeItem value={n.v}>
			<TreeItemLabel>
				{#if n.c}<TreeItemIndicator><Icon name="chevron-right" /></TreeItemIndicator><Icon
						name="folder"
					/>{:else}<Icon name="file" />{/if}<span>{n.l}</span>
			</TreeItemLabel>{#if n.c}<TreeGroup>{@render items(n.c)}</TreeGroup>{/if}
		</TreeItem>{/each}{/snippet}
<div style="width:18rem">
	<Tree aria-label="Files" defaultExpanded={['src', 'lib']} defaultValue="button">
		{@render items(files)}
	</Tree>
</div>
