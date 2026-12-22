<script lang="ts">
	import {
		Stepper,
		StepperDescription,
		StepperIndicator,
		StepperItem,
		StepperList,
		StepperNext,
		StepperPanel,
		StepperPrevious,
		StepperSeparator,
		StepperTitle,
		StepperTrigger
	} from '#registry/components/stepper/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';

	const steps = [
		{ v: 'region', t: 'Region', d: 'Where it runs', p: 'Pick the region closest to your users.' },
		{ v: 'size', t: 'Size', d: 'CPU and memory', p: 'You can resize at any time.' },
		{ v: 'review', t: 'Review', d: 'Cost and name', p: 'Check the monthly cost, then create it.' }
	];
</script>

<Stepper aria-label="New server" defaultValue="size">
	<StepperList>
		{#each steps as s, i (s.v)}<StepperItem value={s.v}>
				<StepperTrigger>
					<StepperIndicator>
						<span>{i + 1}</span><Icon name="check" />
					</StepperIndicator>
				</StepperTrigger><StepperTitle>{s.t}</StepperTitle><StepperDescription>
					{s.d}
				</StepperDescription>{#if i < steps.length - 1}<StepperSeparator />{/if}
			</StepperItem>{/each}
	</StepperList>{#each steps as s (s.v)}<StepperPanel value={s.v}>{s.p}</StepperPanel>{/each}
	<div class="d-row">
		<StepperPrevious data-variant="outline">Back</StepperPrevious><StepperNext
			data-variant="primary"
		>
			Next
		</StepperNext>
	</div>
</Stepper>
