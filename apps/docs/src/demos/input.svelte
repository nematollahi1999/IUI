<script lang="ts">
	import { Input, InputClear, InputGroup } from '#registry/components/input/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';
</script>

<div class="d-grid2">
	<Input placeholder="Project name" aria-label="Project name" />
	<InputGroup>
		<Icon name="search" /><Input placeholder="Search servers" aria-label="Search" />
	</InputGroup>
	<InputGroup>
		<span>https://</span><Input defaultValue="iui.dev" aria-label="Website" /><InputClear
			aria-label="Clear"
		>
			<Icon name="x" />
		</InputClear>
	</InputGroup>
	<Input disabled defaultValue="Disabled" aria-label="Disabled" />
</div>
