<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Tree,
		TreeGroup,
		TreeItem,
		TreeItemIndicator,
		TreeItemLabel
	} from '#registry/components/tree/index.ts';
</script>

<Tree aria-label="Project files">
	<TreeItem value="src">
		<TreeItemLabel>
			<TreeItemIndicator />
			src
		</TreeItemLabel>
		<TreeGroup>
			<TreeItem value="src/index.ts">
				<TreeItemLabel>index.ts</TreeItemLabel>
			</TreeItem>
		</TreeGroup>
	</TreeItem>
	<TreeItem value="package.json">
		<TreeItemLabel>package.json</TreeItemLabel>
	</TreeItem>
</Tree>
