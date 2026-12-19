import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
	RegistryValidationError,
	validateRegistryIndex,
	validateRegistryItem,
	validateRegistryManifest
} from '../src/registry/schema.ts';
import { validateComponentsConfig, ConfigValidationError } from '../src/config/schema.ts';

const registryDir = path.resolve(import.meta.dirname, '../../../registry');

function item(overrides: Record<string, unknown> = {}) {
	return {
		name: 'demo',
		type: 'registry:ui',
		description: 'Demo item',
		files: [
			{ path: 'components/demo/demo.svelte', type: 'registry:ui', target: 'demo/demo.svelte' }
		],
		dependencies: [],
		registryDependencies: [],
		...overrides
	};
}

describe('registry manifest validation', () => {
	it('accepts the real registry manifest', async () => {
		const raw = JSON.parse(await readFile(path.join(registryDir, 'registry.json'), 'utf8'));
		const manifest = validateRegistryManifest(raw);
		const names = manifest.items.map((entry) => entry.name);
		expect(names).toContain('styles');
		expect(names).toContain('button');
		const button = manifest.items.find((entry) => entry.name === 'button');
		expect(button?.dependencies).toContain('tailwind-variants');
	});

	it('rejects duplicate names and unknown registry dependencies', () => {
		expect(() =>
			validateRegistryManifest({ name: 'x', items: [item(), item({ description: 'Second' })] })
		).toThrow(/duplicated/);
		expect(() =>
			validateRegistryManifest({
				name: 'x',
				items: [item({ registryDependencies: ['missing'] })]
			})
		).toThrow(/unknown item "missing"/);
	});

	it('rejects dependency cycles and self dependencies', () => {
		expect(() =>
			validateRegistryManifest({
				name: 'x',
				items: [
					item({ name: 'a', registryDependencies: ['b'] }),
					item({ name: 'b', registryDependencies: ['a'] })
				]
			})
		).toThrow(/cycle/);
		expect(() =>
			validateRegistryManifest({
				name: 'x',
				items: [item({ name: 'a', registryDependencies: ['a'] })]
			})
		).toThrow(/cannot depend on itself/);
	});

	it('rejects unsafe paths, bad names, and unknown types', () => {
		expect(() =>
			validateRegistryItem(
				item({
					files: [
						{
							path: '../secret',
							type: 'registry:ui',
							target: 'demo/demo.svelte'
						}
					]
				})
			)
		).toThrow(RegistryValidationError);
		expect(() =>
			validateRegistryItem(
				item({
					files: [{ path: 'a.svelte', type: 'registry:ui', target: '/abs/a.svelte' }]
				})
			)
		).toThrow(RegistryValidationError);
		expect(() => validateRegistryItem(item({ name: 'Bad Name' }))).toThrow(/kebab-case/);
		expect(() => validateRegistryItem(item({ type: 'registry:other' }))).toThrow(/type/);
		expect(() => validateRegistryItem(item({ dependencies: ['Not A Package'] }))).toThrow(
			/valid npm package name/
		);
	});

	it('validates the index shape', () => {
		const index = validateRegistryIndex({
			name: 'x',
			items: [{ name: 'button', type: 'registry:ui', description: 'Button' }]
		});
		expect(index.items).toHaveLength(1);
		expect(() =>
			validateRegistryIndex({
				name: 'x',
				items: [{ name: 'Bad', type: 'registry:ui', description: 'x' }]
			})
		).toThrow(/kebab-case/);
	});
});

describe('components.json validation', () => {
	const valid = {
		style: 'default',
		tailwind: { css: 'src/app.css', baseColor: 'neutral' },
		aliases: {
			components: '#lib/components',
			ui: '#lib/components/ui',
			utils: '#lib/utils',
			styles: '#lib/styles'
		},
		registry: 'https://example.test/r'
	};

	it('accepts #lib, $lib, and src aliases', () => {
		expect(validateComponentsConfig(valid).aliases.ui).toBe('#lib/components/ui');
		expect(
			validateComponentsConfig({
				...valid,
				aliases: { ...valid.aliases, ui: '$lib/components/ui', styles: 'src/lib/styles' }
			}).aliases.styles
		).toBe('src/lib/styles');
	});

	it('rejects unsafe paths, aliases, and missing fields', () => {
		expect(() =>
			validateComponentsConfig({ ...valid, tailwind: { ...valid.tailwind, css: '../app.css' } })
		).toThrow(ConfigValidationError);
		expect(() =>
			validateComponentsConfig({
				...valid,
				aliases: { ...valid.aliases, ui: '#lib/../secret' }
			})
		).toThrow(ConfigValidationError);
		expect(() => validateComponentsConfig({ ...valid, registry: '' })).toThrow(
			ConfigValidationError
		);
	});
});
