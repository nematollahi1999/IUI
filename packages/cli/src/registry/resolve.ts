import { isValidItemName, type RegistryItem } from './schema.ts';
import { UnknownComponentError, type RegistrySource } from './source.ts';

/**
 * Resolve requested item names and their registry dependencies.
 * Returns items in install order: dependencies come before dependents.
 */
export async function resolveItems(
	source: RegistrySource,
	names: string[]
): Promise<RegistryItem[]> {
	for (const name of names) {
		if (!isValidItemName(name)) {
			throw new UnknownComponentError(name, []);
		}
	}

	const ordered: RegistryItem[] = [];
	const done = new Set<string>();
	const visiting = new Set<string>();

	async function visit(name: string): Promise<void> {
		if (done.has(name)) return;
		if (visiting.has(name)) {
			throw new Error(`Registry dependency cycle detected at "${name}"`);
		}
		visiting.add(name);
		let item: RegistryItem;
		try {
			item = await source.getItem(name);
		} catch (error) {
			if (error instanceof UnknownComponentError) {
				let available = error.available;
				if (available.length === 0) {
					try {
						available = (await source.list()).items.map((entry) => entry.name);
					} catch {
						available = [];
					}
				}
				throw new UnknownComponentError(name, available);
			}
			throw error;
		}
		for (const dependency of item.registryDependencies) {
			await visit(dependency);
		}
		visiting.delete(name);
		done.add(name);
		ordered.push(item);
	}

	for (const name of names) await visit(name);
	return ordered;
}
