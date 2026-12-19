import { describe, expect, it } from 'vitest';
import { CLI_BIN, CLI_PACKAGE, REGISTRY_URL } from './placeholders';

describe('placeholders', () => {
	it('keeps temporary names centralized', () => {
		expect(CLI_PACKAGE).toBe('@YOUR_SCOPE/cli');
		expect(CLI_BIN).toBe('your-ui');
		expect(REGISTRY_URL).toBe('https://YOUR_DOMAIN');
	});
});
