import path from 'node:path';
import type { ComponentsConfig } from '../config/schema.ts';
import { readFileIfExists } from '../utils/files.ts';
import { resolveAliasPath, safeJoin, toPosix } from '../utils/paths.ts';
import type { RegistryItem } from './schema.ts';

export interface PlannedFile {
	item: string;
	targetPath: string;
	targetRelative: string;
	content: string;
	state: 'create' | 'identical' | 'conflict';
}

export function resolveItemBaseDir(
	item: RegistryItem,
	config: ComponentsConfig,
	projectRoot: string
): string {
	switch (item.type) {
		case 'registry:ui':
			return resolveAliasPath(config.aliases.ui, projectRoot);
		case 'registry:style':
			return resolveAliasPath(config.aliases.styles, projectRoot);
	}
}

export async function planItemFiles(
	item: RegistryItem,
	config: ComponentsConfig,
	projectRoot: string
): Promise<PlannedFile[]> {
	const root = path.resolve(projectRoot);
	const baseDir = resolveItemBaseDir(item, config, root);
	const planned: PlannedFile[] = [];

	for (const file of item.files) {
		if (typeof file.content !== 'string') {
			throw new Error(`Registry item "${item.name}" file "${file.path}" has no content`);
		}
		const targetPath = safeJoin(baseDir, file.target);
		const existing = await readFileIfExists(targetPath);
		const state: PlannedFile['state'] =
			existing === null ? 'create' : existing === file.content ? 'identical' : 'conflict';
		planned.push({
			item: item.name,
			targetPath,
			targetRelative: toPosix(path.relative(root, targetPath)),
			content: file.content,
			state
		});
	}

	return planned;
}
