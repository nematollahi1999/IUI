import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview } from '@storybook/svelte-vite';
import '../src/app.css';

const preview: Preview = {
	parameters: {
		layout: 'padded',
		options: { storySort: { method: 'alphabetical' } }
	},
	globalTypes: {
		direction: {
			description: 'Text direction',
			toolbar: { title: 'Direction', icon: 'transfer', items: ['ltr', 'rtl'], dynamicTitle: true }
		}
	},
	initialGlobals: { direction: 'ltr' },
	decorators: [
		(story, context) => {
			document.documentElement.dir = String(context.globals.direction);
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
