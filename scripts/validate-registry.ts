import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	RegistryValidationError,
	validateRegistryManifest,
	type RegistryManifest
} from '../packages/cli/src/registry/schema.ts';
import { isInsideDirectory, safeJoin } from '../packages/cli/src/utils/paths.ts';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export interface ValidatedRegistry {
	dir: string;
	manifest: RegistryManifest;
}

export async function validateRegistrySource(registryDir: string): Promise<ValidatedRegistry> {
	const dir = path.resolve(registryDir);
	const issues: string[] = [];

	let raw: unknown;
	try {
		raw = JSON.parse(await readFile(path.join(dir, 'registry.json'), 'utf8')) as unknown;
	} catch (error) {
		throw new RegistryValidationError([
			`Could not read ${path.join(dir, 'registry.json')}: ${(error as Error).message}`
		]);
	}

	const manifest = validateRegistryManifest(raw);

	for (const item of manifest.items) {
		const targets = new Set<string>();
		for (const file of item.files) {
			if (targets.has(file.target)) {
				issues.push(`item "${item.name}" has duplicate target "${file.target}"`);
			}
			targets.add(file.target);

			let sourcePath: string;
			try {
				sourcePath = safeJoin(dir, file.path);
			} catch (error) {
				issues.push(`item "${item.name}" file "${file.path}": ${(error as Error).message}`);
				continue;
			}
			if (!isInsideDirectory(dir, sourcePath)) {
				issues.push(`item "${item.name}" file "${file.path}" escapes the registry folder`);
				continue;
			}
			try {
				const info = await stat(sourcePath);
				if (!info.isFile()) issues.push(`item "${item.name}" file "${file.path}" is not a file`);
			} catch {
				issues.push(`item "${item.name}" is missing source file "${file.path}"`);
			}
		}
	}

	if (issues.length > 0) throw new RegistryValidationError(issues);
	return { dir, manifest };
}

async function main(): Promise<void> {
	const args = process.argv.slice(2);
	const registryIndex = args.indexOf('--registry');
	const registryDir =
		registryIndex >= 0 && args[registryIndex + 1]
			? path.resolve(args[registryIndex + 1] as string)
			: path.join(repoRoot, 'registry');

	try {
		const { manifest } = await validateRegistrySource(registryDir);
		const fileCount = manifest.items.reduce((total, item) => total + item.files.length, 0);
		console.log(
			`Registry valid: ${manifest.items.length} item(s), ${fileCount} file(s) in ${registryDir}`
		);
	} catch (error) {
		if (error instanceof RegistryValidationError) {
			for (const issue of error.issues) console.error(`error: ${issue}`);
		} else {
			console.error((error as Error).message);
		}
		process.exitCode = 1;
	}
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) await main();
