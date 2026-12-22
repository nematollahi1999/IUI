<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { XIcon } from '@lucide/svelte';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import {
		TokenInput,
		TokenInputEditor,
		TokenInputToken,
		TokenInputTokenRemove
	} from '#registry/components/token-input/index.ts';
	import {
		type TriggerMenuDataItem,
		TriggerMenu,
		TriggerMenuContent,
		TriggerMenuItem,
		TriggerMenuList
	} from '#registry/components/trigger-menu/index.ts';

	const people = [
		{ value: 'hollis', label: 'Hollis Grant' },
		{ value: 'ines', label: 'Inès Moreau' },
		{ value: 'kofi', label: 'Kofi Mensah' },
		{ value: 'wren', label: 'Wren Takahashi' },
		{ value: 'tomasz', label: 'Tomasz Wójcik' }
	];
</script>

<Field>
	<FieldLabel>Message</FieldLabel>
	<TokenInput
		defaultValue={[
			'Ask ',
			{ type: 'mention', value: 'ines', label: 'Inès Moreau' },
			' about the launch.'
		]}
	>
		{#snippet token(token)}
			<TokenInputToken>
				{token.label}
				<TokenInputTokenRemove>
					<XIcon aria-hidden="true" />
				</TokenInputTokenRemove>
			</TokenInputToken>
		{/snippet}
		<TokenInputEditor placeholder="Type @ to mention someone…" />
		<TriggerMenu triggers={[{ char: '@', type: 'mention', items: people }]}>
			<TriggerMenuContent>
				<TriggerMenuList>
					{#snippet children(state)}
						{#each state.items as TriggerMenuDataItem[] as item (item.value)}
							<TriggerMenuItem value={item.value} label={item.label}>
								{item.label}
							</TriggerMenuItem>
						{/each}
					{/snippet}
				</TriggerMenuList>
			</TriggerMenuContent>
		</TriggerMenu>
	</TokenInput>
</Field>
