import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), svelte()],
	resolve: {
		alias: {
			// Stories reference canonical registry source; do not copy components here.
			'#registry': path.resolve(import.meta.dirname, '../../registry')
		}
	}
});
