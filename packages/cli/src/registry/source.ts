import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { readJsonFile } from '../utils/files.ts';
import { safeJoin } from '../utils/paths.ts';
import {
	RegistryValidationError,
	validateRegistryIndex,
	validateRegistryItem,
	validateRegistryManifest,
	type RegistryIndex,
	type RegistryItem
} from './schema.ts';

export class RegistryRequestError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'RegistryRequestError';
	}
}

export class UnknownComponentError extends Error {
	readonly component: string;
	readonly available: string[];

	constructor(component: string, available: string[]) {
		super(
			`Unknown component "${component}". Available: ${available.length > 0 ? available.join(', ') : '(none)'}`
		);
		this.name = 'UnknownComponentError';
		this.component = component;
		this.available = available;
	}
}

export interface RegistrySource {
	list(): Promise<RegistryIndex>;
	getItem(name: string): Promise<RegistryItem>;
}

export function createLocalRegistry(registryDir: string): RegistrySource {
	const root = path.resolve(registryDir);
	let manifestPromise: Promise<RegistryItem[]> | null = null;

	async function loadManifest(): Promise<RegistryItem[]> {
		manifestPromise ??= (async () => {
			const manifestPath = path.join(root, 'registry.json');
			let raw: unknown;
			try {
				raw = await readJsonFile(manifestPath);
			} catch (error) {
				throw new RegistryRequestError(
					`Could not read local registry manifest at ${manifestPath}: ${(error as Error).message}`
				);
			}
			const manifest = validateRegistryManifest(raw);
			return manifest.items;
		})();
		return manifestPromise;
	}

	return {
		async list() {
			const items = await loadManifest();
			return validateRegistryIndex({
				name: 'local',
				items: items.map(({ name, type, description }) => ({ name, type, description }))
			});
		},
		async getItem(name: string) {
			const items = await loadManifest();
			const item = items.find((entry) => entry.name === name);
			if (!item)
				throw new UnknownComponentError(
					name,
					items.map((entry) => entry.name)
				);

			const files = [];
			for (const file of item.files) {
				const sourcePath = safeJoin(root, file.path);
				let content: string;
				try {
					content = await readFile(sourcePath, 'utf8');
				} catch (error) {
					throw new RegistryRequestError(
						`Registry item "${name}" is missing source file ${file.path}: ${(error as Error).message}`
					);
				}
				files.push({ ...file, content });
			}
			return validateRegistryItem({ ...item, files });
		}
	};
}

export function createRemoteRegistry(registryUrl: string): RegistrySource {
	const base = registryUrl.replace(/\/+$/, '');
	const itemCache = new Map<string, Promise<RegistryItem>>();

	async function fetchJson(url: string): Promise<unknown> {
		let response: Response;
		try {
			response = await fetch(url, { signal: AbortSignal.timeout(15000) });
		} catch (error) {
			throw new RegistryRequestError(
				`Could not reach registry at ${url}: ${(error as Error).message}`
			);
		}
		if (!response.ok) {
			throw new RegistryRequestError(`Registry request failed (${response.status}) for ${url}`);
		}
		try {
			return (await response.json()) as unknown;
		} catch {
			throw new RegistryRequestError(`Registry returned invalid JSON for ${url}`);
		}
	}

	return {
		async list() {
			const raw = await fetchJson(`${base}/index.json`);
			return validateRegistryIndex(raw);
		},
		async getItem(name: string) {
			let pending = itemCache.get(name);
			if (!pending) {
				pending = (async () => {
					const raw = await fetchJson(`${base}/${name}.json`);
					const item = validateRegistryItem(raw, `item "${name}"`);
					for (const file of item.files) {
						if (typeof file.content !== 'string') {
							throw new RegistryValidationError([
								`item "${name}" file "${file.path}" has no content`
							]);
						}
					}
					return item;
				})();
				itemCache.set(name, pending);
			}
			return pending;
		}
	};
}

export function createRegistrySource(spec: string, projectRoot: string): RegistrySource {
	const trimmed = spec.trim();
	if (/^https?:\/\//.test(trimmed)) {
		return createRemoteRegistry(trimmed);
	}
	const localDir = path.isAbsolute(trimmed) ? trimmed : path.resolve(projectRoot, trimmed);
	return createLocalRegistry(localDir);
}
