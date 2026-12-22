import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview } from '@storybook/svelte-vite';
import '../src/app.css';

const preview: Preview = {
	parameters: {
		layout: 'padded',
		options: { storySort: { method: 'alphabetical', order: ['Catalog', 'Components'] } }
	},
	globalTypes: {
		direction: {
			description: 'Text direction',
			toolbar: { title: 'Direction', icon: 'transfer', items: ['ltr', 'rtl'], dynamicTitle: true }
		},
		density: {
			description: 'Density',
			toolbar: {
				title: 'Density',
				icon: 'component',
				items: ['comfortable', 'compact'],
				dynamicTitle: true
			}
		}
	},
	initialGlobals: { direction: 'ltr', density: 'comfortable' },
	decorators: [
		(story, context) => {
			document.documentElement.dir = String(context.globals.direction);
			document.documentElement.dataset.density = String(context.globals.density);
			return story();
		},
		withThemeByDataAttribute({
			themes: { light: 'light', dark: 'dark' },
			defaultTheme: 'light',
			attributeName: 'data-theme'
		})
	]
};

export default preview;
