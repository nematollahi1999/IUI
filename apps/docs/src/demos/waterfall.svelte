<script lang="ts">
	import {
		Waterfall,
		WaterfallAxis,
		WaterfallBar,
		WaterfallColumnHeader,
		WaterfallHeaderRow,
		WaterfallIndicator,
		WaterfallRow,
		WaterfallRowHeader,
		visibleWaterfallRows,
		type WaterfallData
	} from '#registry/components/waterfall/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';

	const trace: WaterfallData = [
		{
			value: 'req',
			label: 'POST /checkout',
			start: 0,
			duration: 920,
			children: [
				{ value: 'auth', label: 'auth.verify', start: 12, duration: 64 },
				{ value: 'cart', label: 'cart.load', start: 80, duration: 310 },
				{ value: 'pay', label: 'payments.charge', start: 400, duration: 470 },
				{ value: 'mail', label: 'email.enqueue', start: 880, duration: 30 }
			]
		}
	];
	let expanded = $state(['req']);
	const rows = $derived(visibleWaterfallRows(trace, expanded));
</script>

<Waterfall
	aria-label="Request trace"
	items={trace}
	bind:expanded
	format={{ style: 'unit', unit: 'millisecond', unitDisplay: 'narrow' }}
>
	<WaterfallHeaderRow>
		<WaterfallColumnHeader>Span</WaterfallColumnHeader><WaterfallColumnHeader aria-label="Timeline">
			<WaterfallAxis />
		</WaterfallColumnHeader>
	</WaterfallHeaderRow>{#each rows as { item } (item.value)}<WaterfallRow value={item.value}>
			<WaterfallRowHeader>
				{#if item.children}<WaterfallIndicator>
						<Icon name="chevron-right" />
					</WaterfallIndicator>{/if}{item.label}
			</WaterfallRowHeader><WaterfallBar />
		</WaterfallRow>{/each}
</Waterfall>
