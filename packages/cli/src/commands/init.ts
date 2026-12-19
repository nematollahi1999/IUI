import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { CONFIG_FILE_NAME, readComponentsConfig } from '../config/load.ts';
import { CLI_BIN, CLI_PACKAGE } from '../config/placeholders.ts';
import {
	createDefaultConfig,
	validateComponentsConfig,
	type ComponentsConfig
} from '../config/schema.ts';
import { createRegistrySource } from '../registry/source.ts';
import { planItemFiles, resolveItemBaseDir } from '../registry/plan.ts';
import { atomicWriteFile, readFileIfExists } from '../utils/files.ts';
import {
	getDeclaredDependencyNames,
	hasSvelteDependency,
	readPackageJson,
	type PackageJson
} from '../utils/package-json.ts';
import { relativeImportPath, safeJoin } from '../utils/paths.ts';
import { canPrompt, confirm } from '../utils/prompts.ts';

export interface InitOptions {
	cwd: string;
	registry?: string;
	css?: string;
	yes?: boolean;
	overwrite?: boolean;
}

function detectAliases(pkg: PackageJson): ComponentsConfig['aliases'] {
	const imports = pkg.imports ?? {};
	const usesHashLib = '#lib' in imports || '#lib/*' in imports;
	const prefix = usesHashLib ? '#lib' : '$lib';
	return {
		components: `${prefix}/components`,
		ui: `${prefix}/components/ui`,
		utils: `${prefix}/utils`,
		styles: `${prefix}/styles`
	};
}

async function findCssFiles(dir: string, depth = 0): Promise<string[]> {
	if (depth > 4) return [];
	let entries;
	try {
		entries = await readdir(dir, { withFileTypes: true });
	} catch {
		return [];
	}
	const results: string[] = [];
	for (const entry of entries) {
		if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			results.push(...(await findCssFiles(full, depth + 1)));
		} else if (entry.isFile() && entry.name.endsWith('.css')) {
			results.push(full);
		}
	}
	return results;
}

async function detectCssPath(root: string): Promise<string> {
	const appCss = path.join(root, 'src', 'app.css');
	if ((await readFileIfExists(appCss)) !== null) return 'src/app.css';

	const candidates = await findCssFiles(path.join(root, 'src'));
	for (const candidate of candidates) {
		const content = await readFileIfExists(candidate);
		if (content && /@import\s+['"]tailwindcss['"]/.test(content)) {
			return path.relative(root, candidate).split(path.sep).join('/');
		}
	}
	return 'src/app.css';
}

function hasTailwind4(pkg: PackageJson, cssContent: string | null): boolean {
	const names = new Set(getDeclaredDependencyNames(pkg));
	if (names.has('tailwindcss')) {
		const deps = {
			...pkg.devDependencies,
			...pkg.dependencies
		};
		const version = deps.tailwindcss ?? '';
		const match = /\d+/.exec(version);
		if (match && Number(match[0]) >= 4) return true;
	}
	return Boolean(cssContent && /@import\s+['"]tailwindcss['"]/.test(cssContent));
}

function addCssImport(cssContent: string, importLine: string): string {
	const lines = cssContent.split(/\r?\n/);
	const tailwindIndex = lines.findIndex((line) => /@import\s+['"]tailwindcss['"]/.test(line));
	if (tailwindIndex >= 0) {
		lines.splice(tailwindIndex + 1, 0, importLine);
		return lines.join('\n');
	}
	return `${importLine}\n${cssContent}`;
}

export async function runInit(options: InitOptions): Promise<number> {
	const out = console.log;
	const root = path.resolve(options.cwd);

	const pkg = await readPackageJson(root);
	if (!pkg) {
		console.error(`No package.json found in ${root}.`);
		return 1;
	}
	if (!hasSvelteDependency(pkg)) {
		console.error(
			`This does not look like a Svelte project. Add svelte or @sveltejs/kit to package.json first.`
		);
		return 1;
	}
	if (options.css !== undefined) {
		try {
			safeJoin(root, options.css);
		} catch (error) {
			console.error((error as Error).message);
			return 1;
		}
	}

	const existingConfig = await readComponentsConfig(root);
	let config: ComponentsConfig;
	if (existingConfig) {
		config = {
			...existingConfig,
			tailwind: {
				...existingConfig.tailwind,
				css: options.css ?? existingConfig.tailwind.css
			},
			registry: options.registry ?? existingConfig.registry
		};
		validateComponentsConfig(config);
		out(`Found existing ${CONFIG_FILE_NAME}; using it.`);
	} else {
		const css = options.css ?? (await detectCssPath(root));
		config = createDefaultConfig(detectAliases(pkg), css);
		if (options.registry) config.registry = options.registry;
		validateComponentsConfig(config);
	}

	let source;
	try {
		source = createRegistrySource(config.registry, root);
	} catch (error) {
		console.error((error as Error).message);
		return 1;
	}

	let stylesItem;
	try {
		stylesItem = await source.getItem('styles');
	} catch (error) {
		console.error(
			`Could not load the "styles" registry item from ${config.registry}: ${(error as Error).message}`
		);
		console.error('Pass --registry <local registry folder or registry URL> and try again.');
		return 1;
	}

	const cssPath = safeJoin(root, config.tailwind.css);
	const cssContent = await readFileIfExists(cssPath);
	const stylesDir = resolveItemBaseDir(stylesItem, config, root);
	const planned = await planItemFiles(stylesItem, config, root);
	const conflicts = planned.filter((file) => file.state === 'conflict');
	const writes = planned.filter((file) => file.state !== 'identical');

	let overwrite = Boolean(options.overwrite);
	if (conflicts.length > 0 && !overwrite) {
		const message = `Existing files differ: ${conflicts.map((file) => file.targetRelative).join(', ')}`;
		if (canPrompt()) {
			overwrite = await confirm(`${message}. Overwrite them? Local edits will be lost.`, false);
		} else {
			console.error(`${message}.`);
			console.error('Re-run with --overwrite to replace them. Local edits may be lost.');
			return 1;
		}
		if (!overwrite) {
			console.error('Init cancelled. No files were changed.');
			return 1;
		}
	}
	if (overwrite && conflicts.length > 0) {
		out(
			`Warning: overwriting ${conflicts.length} existing file(s). Local modifications may be lost.`
		);
	}

	const globalsPath = path.join(stylesDir, 'globals.css');
	const relImport = relativeImportPath(cssPath, globalsPath);
	const importLine = `@import '${relImport}';`;
	const globalsRel = path.relative(root, globalsPath).split(path.sep).join('/');

	let cssPlan: { action: 'create' | 'update' | 'skip' | 'manual'; content?: string } = {
		action: 'skip'
	};
	if (cssContent === null) {
		cssPlan = {
			action: 'create',
			content: `@import 'tailwindcss';\n${importLine}\n`
		};
	} else if (cssContent.includes(globalsRel) || cssContent.includes('globals.css')) {
		cssPlan = { action: 'skip' };
	} else {
		let approved = Boolean(options.yes);
		if (!approved && canPrompt()) {
			approved = await confirm(
				`Add "${importLine}" to ${config.tailwind.css}? The existing file will be edited.`,
				true
			);
		}
		if (approved) {
			cssPlan = { action: 'update', content: addCssImport(cssContent, importLine) };
		} else {
			cssPlan = { action: 'manual' };
		}
	}

	const tailwind4 = hasTailwind4(pkg, cssContent);
	if (!tailwind4) {
		out('Warning: Tailwind CSS 4 was not detected in package.json or the CSS entry.');
		out('This registry targets Tailwind CSS 4. Install it before you run the docs app.');
	}

	for (const file of writes) {
		await atomicWriteFile(file.targetPath, file.content);
	}

	const configPath = path.join(root, CONFIG_FILE_NAME);
	const configContent = `${JSON.stringify(config, null, '\t')}\n`;
	const existingConfigContent = await readFileIfExists(configPath);
	if (existingConfigContent !== configContent) {
		await atomicWriteFile(configPath, configContent);
		out(`${existingConfig ? 'Updated' : 'Created'} ${CONFIG_FILE_NAME}`);
	} else {
		out(`Kept ${CONFIG_FILE_NAME}`);
	}

	if (cssPlan.action === 'create' || cssPlan.action === 'update') {
		await atomicWriteFile(cssPath, cssPlan.content ?? '');
	}

	for (const file of planned) {
		const label =
			file.state === 'identical'
				? 'Skipped (unchanged)'
				: file.state === 'conflict'
					? 'Overwrote'
					: 'Created';
		out(`  ${label}: ${file.targetRelative}`);
	}
	if (cssPlan.action === 'create') {
		out(`Created ${config.tailwind.css} with Tailwind and styles imports.`);
	} else if (cssPlan.action === 'update') {
		out(`Added styles import to ${config.tailwind.css}.`);
	} else if (cssPlan.action === 'manual') {
		out(`Add this line to ${config.tailwind.css} yourself:`);
		out(`  ${importLine}`);
	} else if (cssPlan.action === 'skip' && cssContent !== null) {
		out(`${config.tailwind.css} already imports the styles.`);
	}

	out('');
	out('Next steps:');
	out(`  Add a component: pnpm dlx ${CLI_PACKAGE} add button`);
	out(`  List components: pnpm dlx ${CLI_PACKAGE} list`);
	out(`  (CLI binary name: ${CLI_BIN})`);

	return 0;
}
