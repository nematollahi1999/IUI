<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {} from '@lucide/svelte';
	import {
		HoverCard,
		HoverCardArrow,
		HoverCardContent,
		HoverCardTrigger
	} from '#registry/components/hover-card/index.ts';
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectLabel,
		SelectTrigger,
		SelectValue
	} from '#registry/components/select/index.ts';

	const sides = [
		{ value: 'top', label: 'Top' },
		{ value: 'right', label: 'Right' },
		{ value: 'bottom', label: 'Bottom' },
		{ value: 'left', label: 'Left' }
	];
	const aligns = [
		{ value: 'start', label: 'Start' },
		{ value: 'center', label: 'Center' },
		{ value: 'end', label: 'End' }
	];
	type Side = 'top' | 'right' | 'bottom' | 'left';
	type Align = 'start' | 'center' | 'end';

	let side = $state<Side>('bottom');
	let align = $state<Align>('center');
</script>

<div data-slot="stack">
	<div data-slot="controls">
		<Select items={sides} value={side} onValueChange={(next) => next && (side = next as Side)}>
			<SelectLabel>Side</SelectLabel>
			<SelectTrigger>
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				{#each sides as option (option.value)}
					<SelectItem value={option.value}>
						{option.label}
					</SelectItem>
				{/each}
			</SelectContent>
		</Select>
		<Select items={aligns} value={align} onValueChange={(next) => next && (align = next as Align)}>
			<SelectLabel>Align</SelectLabel>
			<SelectTrigger>
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				{#each aligns as option (option.value)}
					<SelectItem value={option.value}>
						{option.label}
					</SelectItem>
				{/each}
			</SelectContent>
		</Select>
	</div>
	<HoverCard>
		<HoverCardTrigger href="https://example.com/people/ines">@ines</HoverCardTrigger>
		<HoverCardContent {side} {align} sideOffset={10}>
			<HoverCardArrow />
			<p>Inès Moreau</p>
			<p>Product designer. Leads the checkout redesign.</p>
		</HoverCardContent>
	</HoverCard>
</div>
