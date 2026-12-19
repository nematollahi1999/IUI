import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { atomicWriteFile, pathExists } from './files.ts';

export interface PackageJson {
	name?: string;
	dependencies?: Record<string, string>;
	devDependencies?: Record<string, string>;
	peerDependencies?: Record<string, string>;
	optionalDependencies?: Record<string, string>;
	imports?: Record<string, string>;
	[key: string]: unknown;
}

export async function readPackageJson(root: string): Promise<PackageJson | null> {
	const filePath = path.join(root, 'package.json');
	if (!(await pathExists(filePath))) return null;
	const raw = await readFile(filePath, 'utf8');
	try {
		return JSON.parse(raw) as PackageJson;
	} catch {
		throw new Error(`Could not parse JSON in ${filePath}`);
	}
}

export function hasSvelteDependency(pkg: PackageJson): boolean {
	const names = new Set(getDeclaredDependencyNames(pkg));
	return names.has('svelte') || names.has('@sveltejs/kit');
}

export function getDeclaredDependencyNames(pkg: PackageJson): string[] {
	return [
		...Object.keys(pkg.dependencies ?? {}),
		...Object.keys(pkg.devDependencies ?? {}),
		...Object.keys(pkg.peerDependencies ?? {}),
		...Object.keys(pkg.optionalDependencies ?? {})
	];
}

export function getMissingDependencies(pkg: PackageJson, required: string[]): string[] {
	const declared = new Set(getDeclaredDependencyNames(pkg));
	return [...new Set(required)].filter((name) => !declared.has(name));
}

// UI SDK is in beta. Pin both packages to the same exact version so copied
// components get a reproducible, verified behavior engine. Matches the
// workspace root dev dependencies.
export const PINNED_DEPENDENCY_VERSIONS: Record<string, string> = {
	'@ui-sdk/core': '0.1.0-beta.25',
	'@ui-sdk/svelte': '0.1.0-beta.25'
};

export async function addDependenciesToPackageJson(root: string, names: string[]): Promise<void> {
	if (names.length === 0) return;
	const filePath = path.join(root, 'package.json');
	const pkg = await readPackageJson(root);
	if (!pkg) throw new Error(`No package.json in ${root}`);
	const dependencies: Record<string, string> = { ...(pkg.dependencies ?? {}) };
	for (const name of names) {
		if (dependencies[name] === undefined) {
			dependencies[name] = PINNED_DEPENDENCY_VERSIONS[name] ?? 'latest';
		}
	}
	const sortedDependencies = Object.fromEntries(
		Object.entries(dependencies).sort(([a], [b]) => a.localeCompare(b))
	);
	const updated: PackageJson = { ...pkg, dependencies: sortedDependencies };
	await atomicWriteFile(filePath, `${JSON.stringify(updated, null, '\t')}\n`);
}

export function detectPackageManager(root: string): 'pnpm' | 'yarn' | 'npm' {
	if (existsSync(path.join(root, 'pnpm-lock.yaml'))) return 'pnpm';
	if (existsSync(path.join(root, 'yarn.lock'))) return 'yarn';
	return 'npm';
}
