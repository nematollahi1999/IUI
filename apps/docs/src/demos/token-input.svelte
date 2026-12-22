<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		TokenInput,
		TokenInputEditor,
		type TokenInputValue
	} from '#registry/components/token-input/index.ts';

	const draft: TokenInputValue = [
		'Explain ',
		{ type: 'file', value: 'src/routes.ts', label: 'routes.ts' }
	];
</script>

<TokenInput defaultValue={draft}>
	<TokenInputEditor aria-label="Prompt" />
</TokenInput>
