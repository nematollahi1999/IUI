import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Catalog from '../../../docs/src/catalog/Catalog.svelte';
import Dashboard from '../../../docs/src/catalog/Dashboard.svelte';
import type { Component } from 'svelte';

const meta = {
	title: 'Catalog',
	component: Catalog,
	parameters: { layout: 'fullscreen' }
} satisfies Meta<typeof Catalog>;

export default meta;

type Story = StoryObj;

export const AllComponents: Story = {
	args: {
		href: (name: string) => `./?path=/story/components-${name}--basic`
	}
};

export const ExampleDashboard: Story = {
	render: () => ({ Component: Dashboard as Component<Record<string, never>> }) as never
};
