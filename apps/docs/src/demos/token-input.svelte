<script lang="ts">
	import {
		TokenInput,
		TokenInputEditor,
		TokenInputToken,
		TokenInputTokenRemove
	} from '#registry/components/token-input/index.ts';
	import {
		TriggerMenu,
		TriggerMenuContent,
		TriggerMenuItem,
		TriggerMenuList,
		type TriggerMenuDataItem
	} from '#registry/components/trigger-menu/index.ts';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';

	const people = [
		{ value: 'sara', label: 'Sara Moradi' },
		{ value: 'arash', label: 'Arash Karimi' },
		{ value: 'nora', label: 'Nora Berg' }
	];
</script>

<div class="d-w">
	<Field>
		<FieldLabel>Message</FieldLabel>
		<TokenInput
			defaultValue={[
				'Ask ',
				{ type: 'mention', value: 'sara', label: 'Sara Moradi' },
				' to review the deploy'
			]}
		>
			{#snippet token(t)}<TokenInputToken>
					{t.label}<TokenInputTokenRemove><Icon name="x" /></TokenInputTokenRemove>
				</TokenInputToken>{/snippet}
			<TokenInputEditor placeholder="Type @ to mention someone" />
			<TriggerMenu triggers={[{ char: '@', type: 'mention', items: people }]}>
				<TriggerMenuContent>
					<TriggerMenuList>
						{#snippet children(
							state
						)}{#each state.items as TriggerMenuDataItem[] as p (p.value)}<TriggerMenuItem
									value={p.value}
									label={p.label}
								>
									{p.label}
								</TriggerMenuItem>{/each}{/snippet}
					</TriggerMenuList>
				</TriggerMenuContent>
			</TriggerMenu>
		</TokenInput>
	</Field>
</div>
