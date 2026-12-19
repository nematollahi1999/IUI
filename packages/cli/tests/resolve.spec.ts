import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { resolveItems } from '../src/registry/resolve.ts';
import type { RegistryItem, RegistryIndex } from '../src/registry/schema.ts';
import { UnknownComponentError, type RegistrySource } from '../src/registry/source.ts';
import {
	PathTraversalError,
	relativeImportPath,
	resolveAliasPath,
	safeJoin
} from '../src/utils/paths.ts';

function makeItem(name: string, registryDependencies: string[] = []): RegistryItem {
	return {
		name,
		type: 'registry:ui',
		description: name,
		files: [{ path: `${name}.svelte`, type: 'registry:ui', target: `${name}/${name}.svelte` }],
		dependencies: [],
		registryDependencies
	};
}

function memorySource(items: RegistryItem[]): RegistrySource {
	return {
		async list(): Promise<RegistryIndex> {
			return {
				name: 'test',
				items: items.map(({ name, type, description }) => ({ name, type, description }))
			};
		},
		async getItem(name: string) {
			const item = items.find((entry) => entry.name === name);
			if (!item) throw new UnknownComponentError(name, []);
			return item;
		}
	};
}

describe('resolveItems', () => {
	it('returns dependencies before dependents', async () => {
		const source = memorySource([
			makeItem('composed', ['base']),
			makeItem('base'),
			makeItem('other')
		]);
		const result = await resolveItems(source, ['composed', 'other']);
		expect(result.map((item) => item.name)).toEqual(['base', 'composed', 'other']);
	});

	it('deduplicates shared dependencies', async () => {
		const source = memorySource([
			makeItem('a', ['base']),
			makeItem('b', ['base']),
			makeItem('base')
		]);
		const result = await resolveItems(source, ['a', 'b']);
		expect(result.map((item) => item.name)).toEqual(['base', 'a', 'b']);
	});

	it('reports unknown components with available names', async () => {
		const source = memorySource([makeItem('button')]);
		await expect(resolveItems(source, ['missing'])).rejects.toThrow(
			/Unknown component "missing"\. Available: button/
		);
	});

	it('rejects cycles', async () => {
		const source = memorySource([makeItem('a', ['b']), makeItem('b', ['a'])]);
		await expect(resolveItems(source, ['a'])).rejects.toThrow(/cycle/);
	});
});

describe('path helpers', () => {
	const root = path.resolve('/tmp/consumer-project');

	it('resolves $lib and #lib aliases to src/lib', () => {
		expect(resolveAliasPath('#lib/components/ui', root)).toBe(
			path.join(root, 'src/lib/components/ui')
		);
		expect(resolveAliasPath('$lib/utils', root)).toBe(path.join(root, 'src/lib/utils'));
		expect(resolveAliasPath('src/lib/styles', root)).toBe(path.join(root, 'src/lib/styles'));
		expect(resolveAliasPath('./src/lib/styles', root)).toBe(path.join(root, 'src/lib/styles'));
	});

	it('rejects path traversal and unsupported aliases', () => {
		expect(() => safeJoin(root, '../outside.txt')).toThrow(PathTraversalError);
		expect(() => safeJoin(root, '/etc/passwd')).toThrow(PathTraversalError);
		expect(() => resolveAliasPath('#lib/../secret', root)).toThrow(PathTraversalError);
		expect(() => resolveAliasPath('@/components', root)).toThrow(PathTraversalError);
		expect(() => safeJoin(root, 'button/../../outside')).toThrow(PathTraversalError);
	});

	it('computes a posix relative import path', () => {
		const css = path.join(root, 'src/app.css');
		const globals = path.join(root, 'src/lib/styles/globals.css');
		expect(relativeImportPath(css, globals)).toBe('./lib/styles/globals.css');
	});
});
