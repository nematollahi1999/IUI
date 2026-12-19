import { defineConfig } from '@playwright/test';

export default defineConfig({
	webServer: {
		command: 'pnpm run build && pnpm run preview',
		port: 4173,
		reuseExistingServer: !process.env.CI
	},
	use: {
		baseURL: 'http://localhost:4173',
		// Default to bundled Chromium. Set PLAYWRIGHT_CHANNEL=chrome to use installed Chrome.
		channel: process.env.PLAYWRIGHT_CHANNEL || undefined
	},
	testMatch: '**/*.e2e.{ts,js}'
});
