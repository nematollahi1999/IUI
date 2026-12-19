import path from 'node:path';
import { readComponentsConfig } from '../config/load.ts';
import { createRegistrySource } from '../registry/source.ts';

export interface ListOptions {
	cwd: string;
	registry?: string;
}

export async function runList(options: ListOptions): Promise<number> {
	const out = console.log;
	const root = path.resolve(options.cwd);

	const config = await readComponentsConfig(root);
	const registrySpec = options.registry ?? config?.registry;
	if (!registrySpec) {
		console.error(
			`No components.json found in ${root}. Run "your-ui init" first, or pass --registry.`
		);
		return 1;
	}

	const source = createRegistrySource(registrySpec, root);
	try {
		const index = await source.list();
		if (index.items.length === 0) {
			out('No components found in the registry.');
			return 0;
		}
		const nameWidth = Math.max(...index.items.map((item) => item.name.length));
		for (const item of index.items) {
			out(`${item.name.padEnd(nameWidth)}  ${item.type.padEnd(15)}  ${item.description}`);
		}
		return 0;
	} catch (error) {
		console.error((error as Error).message);
		return 1;
	}
}
