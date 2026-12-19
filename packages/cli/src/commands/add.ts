import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { requireComponentsConfig } from '../config/load.ts';
import { createRegistrySource } from '../registry/source.ts';
import { resolveItems } from '../registry/resolve.ts';
import { planItemFiles, type PlannedFile } from '../registry/plan.ts';
import { atomicWriteFile } from '../utils/files.ts';
import {
	addDependenciesToPackageJson,
	detectPackageManager,
	getMissingDependencies,
	readPackageJson
} from '../utils/package-json.ts';
import { canPrompt, confirm } from '../utils/prompts.ts';

export interface AddOptions {
	cwd: string;
	names: string[];
	registry?: string;
	overwrite?: boolean;
	dryRun?: boolean;
	noInstall?: boolean;
	yes?: boolean;
}

export async function runAdd(options: AddOptions): Promise<number> {
	const out = console.log;
	const root = path.resolve(options.cwd);

	if (options.names.length === 0) {
		console.error('Specify at least one component name: your-ui add <name> [name...]');
		return 1;
	}

	let config;
	try {
		config = await requireComponentsConfig(root);
	} catch (error) {
		console.error((error as Error).message);
		return 1;
	}

	const registrySpec = options.registry ?? config.registry;
	const source = createRegistrySource(registrySpec, root);

	let items;
	try {
		items = await resolveItems(source, options.names);
	} catch (error) {
		console.error((error as Error).message);
		return 1;
	}

	const planned: PlannedFile[] = [];
	try {
		for (const item of items) {
			planned.push(...(await planItemFiles(item, config, root)));
		}
	} catch (error) {
		console.error((error as Error).message);
		return 1;
	}

	const conflicts = planned.filter((file) => file.state === 'conflict');
	const writes = planned.filter((file) => file.state === 'create');
	const overwrites = planned.filter((file) => file.state === 'conflict');
	const skipped = planned.filter((file) => file.state === 'identical');

	if (options.dryRun) {
		out('Dry run: no files or package.json will be changed.');
		for (const file of writes) out(`  Would create: ${file.targetRelative}`);
		for (const file of overwrites) {
			out(`  Would conflict (needs --overwrite): ${file.targetRelative}`);
		}
		for (const file of skipped) out(`  Would skip (unchanged): ${file.targetRelative}`);
		return 0;
	}

	let overwrite = Boolean(options.overwrite);
	if (conflicts.length > 0 && !overwrite) {
		const list = conflicts.map((file) => `  ${file.targetRelative}`).join('\n');
		if (canPrompt() && !options.yes) {
			overwrite = await confirm(
				`These files already exist and differ:\n${list}\nOverwrite them? Local edits will be lost.`,
				false
			);
		}
		if (!overwrite) {
			console.error(`Refusing to overwrite existing files:\n${list}`);
			console.error('Re-run with --overwrite to replace them. Local edits may be lost.');
			return 1;
		}
	}
	if (options.overwrite && conflicts.length > 0) {
		out(
			`Warning: --overwrite replaces ${conflicts.length} existing file(s). Local modifications may be lost.`
		);
	}

	const pkg = await readPackageJson(root);
	const requiredDependencies = items.flatMap((item) => item.dependencies);
	const usesUiSdk = requiredDependencies.includes('@ui-sdk/core');
	const missingDependencies = pkg ? getMissingDependencies(pkg, requiredDependencies) : [];

	for (const file of planned) {
		if (file.state === 'identical') {
			out(`  Skipped (unchanged): ${file.targetRelative}`);
			continue;
		}
		if (file.state === 'conflict' && !overwrite) continue;
		await atomicWriteFile(file.targetPath, file.content);
		out(`  ${file.state === 'conflict' ? 'Overwrote' : 'Created'}: ${file.targetRelative}`);
	}

	if (usesUiSdk) {
		out(
			"Note: add @import '@ui-sdk/core/layer.css'; to the top of your CSS entry so UI SDK popups and resets work."
		);
	}

	if (missingDependencies.length > 0) {
		if (pkg) {
			await addDependenciesToPackageJson(root, missingDependencies);
			out(`Added dependencies to package.json: ${missingDependencies.join(', ')}`);
			if (!options.noInstall) {
				const manager = detectPackageManager(root);
				const args =
					manager === 'npm' ? ['install', ...missingDependencies] : ['add', ...missingDependencies];
				out(`Running: ${manager} ${args.join(' ')}`);
				const result = spawnSync(manager, args, { cwd: root, stdio: 'inherit' });
				if (result.error || result.status !== 0) {
					console.error(
						`Could not install dependencies with ${manager}. Run "${manager} ${args.join(' ')}" yourself.`
					);
					return 1;
				}
			} else {
				out('Skipped package install (--no-install). Run your package manager install.');
			}
		} else {
			out(
				`No package.json found. Add these dependencies yourself: ${missingDependencies.join(', ')}`
			);
		}
	}

	return 0;
}
