import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathExists } from '../utils/files.ts';
import { validateComponentsConfig, type ComponentsConfig } from './schema.ts';

export const CONFIG_FILE_NAME = 'components.json';

export async function readComponentsConfig(root: string): Promise<ComponentsConfig | null> {
	const filePath = path.join(root, CONFIG_FILE_NAME);
	if (!(await pathExists(filePath))) return null;
	const raw = await readFile(filePath, 'utf8');
	let parsed: unknown;
	try {
		parsed = JSON.parse(raw);
	} catch {
		throw new Error(`Could not parse JSON in ${filePath}`);
	}
	return validateComponentsConfig(parsed);
}

export async function requireComponentsConfig(root: string): Promise<ComponentsConfig> {
	const config = await readComponentsConfig(root);
	if (!config) {
		throw new Error(
			`No ${CONFIG_FILE_NAME} found in ${root}. Run "your-ui init" first, or pass --registry.`
		);
	}
	return config;
}
