import type { StorybookConfig } from '@storybook/svelte-vite';

const config: StorybookConfig = {
	stories: ['../src/**/*.stories.@(svelte|ts)'],
	// The demos use images that live with the docs app.
	staticDirs: ['../../docs/static'],
	addons: ['@storybook/addon-a11y', '@storybook/addon-themes'],
	framework: {
		name: '@storybook/svelte-vite',
		// Prop docs need their own file watcher and there is no docs addon to show them.
		options: { docgen: false }
	},
	core: {
		disableTelemetry: true
	},
	features: {
		docgenServer: false
	}
};

export default config;
