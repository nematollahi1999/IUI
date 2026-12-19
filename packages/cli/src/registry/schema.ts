export const REGISTRY_ITEM_TYPES = ['registry:ui', 'registry:style'] as const;

export type RegistryItemType = (typeof REGISTRY_ITEM_TYPES)[number];

export interface RegistryFile {
	path: string;
	type: RegistryItemType;
	target: string;
	content?: string;
}

export interface RegistryItem {
	name: string;
	type: RegistryItemType;
	description: string;
	files: RegistryFile[];
	dependencies: string[];
	registryDependencies: string[];
}

export interface RegistryManifest {
	name: string;
	items: RegistryItem[];
}

export interface RegistryIndexEntry {
	name: string;
	type: RegistryItemType;
	description: string;
}

export interface RegistryIndex {
	name: string;
	items: RegistryIndexEntry[];
}

export class RegistryValidationError extends Error {
	readonly issues: string[];

	constructor(issues: string[]) {
		super(`Invalid registry data:\n${issues.map((issue) => `- ${issue}`).join('\n')}`);
		this.name = 'RegistryValidationError';
		this.issues = issues;
	}
}

const ITEM_NAME_PATTERN = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
const PACKAGE_NAME_PATTERN = /^(@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/;

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isItemType(value: unknown): value is RegistryItemType {
	return typeof value === 'string' && (REGISTRY_ITEM_TYPES as readonly string[]).includes(value);
}

export function isValidItemName(name: string): boolean {
	return ITEM_NAME_PATTERN.test(name);
}

export function isSafeRelativePath(value: string): boolean {
	if (value.length === 0 || value.includes('\\') || value.includes('\0')) return false;
	if (value.startsWith('/') || /^[a-zA-Z]:/.test(value)) return false;
	const segments = value.split('/');
	return segments.every((segment) => segment !== '' && segment !== '.' && segment !== '..');
}

function checkStringArray(
	value: unknown,
	label: string,
	issues: string[],
	validateItem?: (entry: string) => string | null
): string[] {
	if (!Array.isArray(value)) {
		issues.push(`${label} must be an array of strings`);
		return [];
	}
	const result: string[] = [];
	for (const [index, entry] of value.entries()) {
		if (typeof entry !== 'string' || entry.length === 0) {
			issues.push(`${label}[${index}] must be a non-empty string`);
			continue;
		}
		const problem = validateItem?.(entry);
		if (problem) {
			issues.push(`${label}[${index}]: ${problem}`);
			continue;
		}
		result.push(entry);
	}
	return result;
}

function validateFiles(value: unknown, label: string, issues: string[]): RegistryFile[] {
	if (!Array.isArray(value) || value.length === 0) {
		issues.push(`${label} must be a non-empty array`);
		return [];
	}
	const files: RegistryFile[] = [];
	for (const [index, entry] of value.entries()) {
		const entryLabel = `${label}[${index}]`;
		if (!isRecord(entry)) {
			issues.push(`${entryLabel} must be an object`);
			continue;
		}
		const { path, type, target, content } = entry;
		if (typeof path !== 'string' || !isSafeRelativePath(path)) {
			issues.push(`${entryLabel}.path must be a safe relative path`);
		}
		if (!isItemType(type)) {
			issues.push(`${entryLabel}.type must be one of ${REGISTRY_ITEM_TYPES.join(', ')}`);
		}
		if (typeof target !== 'string' || !isSafeRelativePath(target)) {
			issues.push(`${entryLabel}.target must be a safe relative path`);
		}
		if (content !== undefined && typeof content !== 'string') {
			issues.push(`${entryLabel}.content must be a string when present`);
		}
		if (
			typeof path === 'string' &&
			isSafeRelativePath(path) &&
			typeof type === 'string' &&
			isItemType(type) &&
			typeof target === 'string' &&
			isSafeRelativePath(target) &&
			(content === undefined || typeof content === 'string')
		) {
			files.push({ path, type, target, ...(content === undefined ? {} : { content }) });
		}
	}
	return files;
}

function collectItemIssues(value: unknown, label: string, issues: string[]): RegistryItem | null {
	if (!isRecord(value)) {
		issues.push(`${label} must be an object`);
		return null;
	}
	const before = issues.length;
	const { name, type, description, files, dependencies, registryDependencies } = value;

	if (typeof name !== 'string' || !isValidItemName(name)) {
		issues.push(`${label}.name must be kebab-case`);
	}
	if (!isItemType(type)) {
		issues.push(`${label}.type must be one of ${REGISTRY_ITEM_TYPES.join(', ')}`);
	}
	if (typeof description !== 'string' || description.trim().length === 0) {
		issues.push(`${label}.description must be a non-empty string`);
	}
	const validFiles = validateFiles(files, `${label}.files`, issues);
	const validDependencies = checkStringArray(
		dependencies,
		`${label}.dependencies`,
		issues,
		(entry) => (PACKAGE_NAME_PATTERN.test(entry) ? null : 'must be a valid npm package name')
	);
	const validRegistryDependencies = checkStringArray(
		registryDependencies,
		`${label}.registryDependencies`,
		issues,
		(entry) => (isValidItemName(entry) ? null : 'must be a kebab-case registry item name')
	);

	if (issues.length !== before) return null;
	return {
		name: name as string,
		type: type as RegistryItemType,
		description: description as string,
		files: validFiles,
		dependencies: validDependencies,
		registryDependencies: validRegistryDependencies
	};
}

export function validateRegistryItem(value: unknown, label = 'item'): RegistryItem {
	const issues: string[] = [];
	const item = collectItemIssues(value, label, issues);
	if (!item || issues.length > 0) throw new RegistryValidationError(issues);
	return item;
}

export function findDependencyCycles(items: RegistryItem[]): string[][] {
	const byName = new Map(items.map((item) => [item.name, item]));
	const state = new Map<string, 'visiting' | 'done'>();
	const stack: string[] = [];
	const cycles: string[][] = [];

	function visit(name: string): void {
		const current = state.get(name);
		if (current === 'done') return;
		if (current === 'visiting') {
			const start = stack.indexOf(name);
			cycles.push([...stack.slice(start), name]);
			return;
		}
		state.set(name, 'visiting');
		stack.push(name);
		const item = byName.get(name);
		for (const dependency of item?.registryDependencies ?? []) {
			if (byName.has(dependency)) visit(dependency);
		}
		stack.pop();
		state.set(name, 'done');
	}

	for (const item of items) visit(item.name);
	return cycles;
}

export function validateRegistryManifest(value: unknown): RegistryManifest {
	const issues: string[] = [];
	if (!isRecord(value)) {
		throw new RegistryValidationError(['manifest must be an object']);
	}
	if (typeof value.name !== 'string' || value.name.trim().length === 0) {
		issues.push('manifest.name must be a non-empty string');
	}
	if (!Array.isArray(value.items) || value.items.length === 0) {
		issues.push('manifest.items must be a non-empty array');
		throw new RegistryValidationError(issues);
	}

	const items: RegistryItem[] = [];
	const seen = new Set<string>();
	for (const [index, entry] of value.items.entries()) {
		const item = collectItemIssues(entry, `items[${index}]`, issues);
		if (!item) continue;
		if (seen.has(item.name)) {
			issues.push(`items[${index}].name "${item.name}" is duplicated`);
			continue;
		}
		seen.add(item.name);
		items.push(item);
	}

	for (const item of items) {
		for (const dependency of item.registryDependencies) {
			if (dependency === item.name) {
				issues.push(`item "${item.name}" cannot depend on itself`);
			} else if (!seen.has(dependency)) {
				issues.push(`item "${item.name}" depends on unknown item "${dependency}"`);
			}
		}
	}

	if (issues.length === 0) {
		for (const cycle of findDependencyCycles(items)) {
			issues.push(`registry dependency cycle: ${cycle.join(' -> ')}`);
		}
	}

	if (issues.length > 0) throw new RegistryValidationError(issues);
	return { name: value.name as string, items };
}

export function validateRegistryIndex(value: unknown): RegistryIndex {
	const issues: string[] = [];
	if (!isRecord(value)) {
		throw new RegistryValidationError(['index must be an object']);
	}
	if (typeof value.name !== 'string' || value.name.trim().length === 0) {
		issues.push('index.name must be a non-empty string');
	}
	if (!Array.isArray(value.items)) {
		issues.push('index.items must be an array');
		throw new RegistryValidationError(issues);
	}
	const items: RegistryIndexEntry[] = [];
	for (const [index, entry] of value.items.entries()) {
		if (!isRecord(entry)) {
			issues.push(`items[${index}] must be an object`);
			continue;
		}
		const { name, type, description } = entry;
		if (typeof name !== 'string' || !isValidItemName(name)) {
			issues.push(`items[${index}].name must be kebab-case`);
		}
		if (!isItemType(type)) {
			issues.push(`items[${index}].type must be one of ${REGISTRY_ITEM_TYPES.join(', ')}`);
		}
		if (typeof description !== 'string' || description.trim().length === 0) {
			issues.push(`items[${index}].description must be a non-empty string`);
		}
		if (
			typeof name === 'string' &&
			isValidItemName(name) &&
			isItemType(type) &&
			typeof description === 'string' &&
			description.trim().length > 0
		) {
			items.push({ name, type, description });
		}
	}
	if (issues.length > 0) throw new RegistryValidationError(issues);
	return { name: value.name as string, items };
}
