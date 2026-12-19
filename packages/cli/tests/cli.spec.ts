import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const cliPath = path.resolve(import.meta.dirname, '../src/index.ts');
const registryDir = path.resolve(import.meta.dirname, '../../../registry');
const tempDirs: string[] = [];

afterEach(async () => {
	await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
});

function runCli(args: string[], cwd: string) {
	return spawnSync(process.execPath, [cliPath, ...args, '--cwd', cwd], {
		encoding: 'utf8',
		input: ''
	});
}

async function createProject(options: { svelte?: boolean } = {}) {
	const dir = await mkdtemp(path.join(os.tmpdir(), 'your-ui-cli-'));
	tempDirs.push(dir);
	await mkdir(path.join(dir, 'src'), { recursive: true });
	const pkg = {
		name: 'fixture-app',
		private: true,
		type: 'module',
		imports: { '#lib': './src/lib/index.js', '#lib/*': './src/lib/*' },
		dependencies: options.svelte === false ? {} : { svelte: '^5.61.1', '@sveltejs/kit': '^3.5.3' },
		devDependencies: { tailwindcss: '^4.3.5' }
	};
	await writeFile(path.join(dir, 'package.json'), `${JSON.stringify(pkg, null, '\t')}\n`);
	await writeFile(path.join(dir, 'src/app.css'), "@import 'tailwindcss';\n");
	return dir;
}

async function readJson(filePath: string) {
	return JSON.parse(await readFile(filePath, 'utf8')) as Record<string, any>;
}

async function createCustomRegistry(
	items: Array<{
		name: string;
		type: 'registry:ui' | 'registry:style';
		description: string;
		files: Record<string, string>;
		registryDependencies?: string[];
	}>
) {
	const dir = await mkdtemp(path.join(os.tmpdir(), 'your-ui-registry-'));
	tempDirs.push(dir);
	const manifest = {
		name: 'test-registry',
		items: items.map((item) => ({
			name: item.name,
			type: item.type,
			description: item.description,
			files: Object.keys(item.files).map((filePath) => ({
				path: filePath,
				type: item.type,
				target: filePath.replace(/^components\//, '')
			})),
			dependencies: [],
			registryDependencies: item.registryDependencies ?? []
		}))
	};
	await writeFile(path.join(dir, 'registry.json'), JSON.stringify(manifest, null, '\t'));
	for (const item of items) {
		for (const [filePath, content] of Object.entries(item.files)) {
			const full = path.join(dir, filePath);
			await mkdir(path.dirname(full), { recursive: true });
			await writeFile(full, content);
		}
	}
	return dir;
}

describe('cli init', () => {
	it('creates components.json, copies styles, and adds the CSS import', async () => {
		const dir = await createProject();
		const result = runCli(['init', '--registry', registryDir, '--yes'], dir);
		expect(result.status, result.stderr).toBe(0);

		const config = await readJson(path.join(dir, 'components.json'));
		expect(config.aliases).toEqual({
			components: '#lib/components',
			ui: '#lib/components/ui',
			utils: '#lib/utils',
			styles: '#lib/styles'
		});
		expect(config.tailwind).toEqual({ css: 'src/app.css', baseColor: 'neutral' });
		expect(config.registry).toBe(registryDir);

		for (const file of ['tokens.css', 'themes.css', 'globals.css']) {
			const copied = await readFile(path.join(dir, 'src/lib/styles', file), 'utf8');
			const source = await readFile(path.join(registryDir, 'styles', file), 'utf8');
			expect(copied).toBe(source);
		}

		const css = await readFile(path.join(dir, 'src/app.css'), 'utf8');
		expect(css).toContain("@import 'tailwindcss';");
		expect(css).toContain("@import './lib/styles/globals.css';");
		expect(css.match(/globals\.css/g)).toHaveLength(1);
	});

	it('is idempotent on a second run', async () => {
		const dir = await createProject();
		expect(runCli(['init', '--registry', registryDir, '--yes'], dir).status).toBe(0);
		const second = runCli(['init', '--registry', registryDir, '--yes'], dir);
		expect(second.status, second.stderr).toBe(0);
		const css = await readFile(path.join(dir, 'src/app.css'), 'utf8');
		expect(css.match(/globals\.css/g)).toHaveLength(1);
		expect(second.stdout).toContain('Skipped (unchanged)');
	});

	it('refuses non-Svelte projects', async () => {
		const dir = await createProject({ svelte: false });
		const result = runCli(['init', '--registry', registryDir, '--yes'], dir);
		expect(result.status).toBe(1);
		expect(result.stderr).toContain('not look like a Svelte project');
		await expect(readFile(path.join(dir, 'components.json'))).rejects.toThrow();
	});

	it('refuses to overwrite differing style files without --overwrite', async () => {
		const dir = await createProject();
		expect(runCli(['init', '--registry', registryDir, '--yes'], dir).status).toBe(0);
		const tokensPath = path.join(dir, 'src/lib/styles/tokens.css');
		await writeFile(tokensPath, '/* local edit */\n');

		const refused = runCli(['init', '--registry', registryDir, '--yes'], dir);
		expect(refused.status).toBe(1);
		expect(refused.stderr).toContain('--overwrite');
		expect(await readFile(tokensPath, 'utf8')).toBe('/* local edit */\n');

		const forced = runCli(['init', '--registry', registryDir, '--yes', '--overwrite'], dir);
		expect(forced.status, forced.stderr).toBe(0);
		expect(forced.stdout).toContain('Warning');
		expect(await readFile(tokensPath, 'utf8')).not.toBe('/* local edit */\n');
	});

	it('does not edit existing CSS without confirmation', async () => {
		const dir = await createProject();
		const before = await readFile(path.join(dir, 'src/app.css'), 'utf8');
		const result = runCli(['init', '--registry', registryDir], dir);
		expect(result.status, result.stderr).toBe(0);
		expect(await readFile(path.join(dir, 'src/app.css'), 'utf8')).toBe(before);
		expect(result.stdout).toContain('Add this line to src/app.css yourself');
	});
});

describe('cli add and list', () => {
	async function initProject() {
		const dir = await createProject();
		const init = runCli(['init', '--registry', registryDir, '--yes'], dir);
		expect(init.status, init.stderr).toBe(0);
		return dir;
	}

	it('copies canonical source and declares missing dependencies', async () => {
		const dir = await initProject();
		const result = runCli(['add', 'button', '--no-install'], dir);
		expect(result.status, result.stderr).toBe(0);

		for (const file of ['button.svelte', 'button.variants.ts', 'index.ts']) {
			const copied = await readFile(path.join(dir, 'src/lib/components/ui/button', file), 'utf8');
			const source = await readFile(path.join(registryDir, 'components/button', file), 'utf8');
			expect(copied).toBe(source);
		}

		const pkg = await readJson(path.join(dir, 'package.json'));
		expect(pkg.dependencies['tailwind-variants']).toBe('latest');
	});

	it('installs registry dependencies and pins the UI SDK versions', async () => {
		const dir = await initProject();
		const result = runCli(['add', 'dialog', '--no-install'], dir);
		expect(result.status, result.stderr).toBe(0);
		expect(result.stdout).toContain("@import '@ui-sdk/core/layer.css';");

		for (const file of ['dialog.svelte', 'dialog-parts.ts', 'index.ts']) {
			const copied = await readFile(path.join(dir, 'src/lib/components/ui/dialog', file), 'utf8');
			const source = await readFile(path.join(registryDir, 'components/dialog', file), 'utf8');
			expect(copied).toBe(source);
		}
		expect(
			await readFile(path.join(dir, 'src/lib/components/ui/button/button.svelte'), 'utf8')
		).toContain('<button');

		const pkg = await readJson(path.join(dir, 'package.json'));
		expect(pkg.dependencies['@ui-sdk/core']).toBe('0.1.0-beta.25');
		expect(pkg.dependencies['@ui-sdk/svelte']).toBe('0.1.0-beta.25');
		expect(pkg.dependencies['tailwind-variants']).toBe('latest');
	});

	it('refuses to overwrite modified files unless --overwrite is set', async () => {
		const dir = await initProject();
		expect(runCli(['add', 'button', '--no-install'], dir).status).toBe(0);
		const target = path.join(dir, 'src/lib/components/ui/button/button.svelte');
		await writeFile(target, '<!-- local edit -->\n');

		const refused = runCli(['add', 'button', '--no-install'], dir);
		expect(refused.status).toBe(1);
		expect(refused.stderr).toContain('Refusing to overwrite');
		expect(refused.stderr).toContain('--overwrite');
		expect(await readFile(target, 'utf8')).toBe('<!-- local edit -->\n');

		const forced = runCli(['add', 'button', '--no-install', '--overwrite'], dir);
		expect(forced.status, forced.stderr).toBe(0);
		expect(forced.stdout).toContain('Warning');
		expect(await readFile(target, 'utf8')).not.toBe('<!-- local edit -->\n');
	});

	it('previews changes with --dry-run and writes nothing', async () => {
		const dir = await initProject();
		const beforePkg = await readFile(path.join(dir, 'package.json'), 'utf8');
		const result = runCli(['add', 'badge', '--dry-run', '--no-install'], dir);
		expect(result.status, result.stderr).toBe(0);
		expect(result.stdout).toContain('Would create');
		await expect(
			readFile(path.join(dir, 'src/lib/components/ui/badge/badge.svelte'))
		).rejects.toThrow();
		expect(await readFile(path.join(dir, 'package.json'), 'utf8')).toBe(beforePkg);
	});

	it('lists registry items', async () => {
		const dir = await initProject();
		const result = runCli(['list'], dir);
		expect(result.status, result.stderr).toBe(0);
		expect(result.stdout).toContain('button');
		expect(result.stdout).toContain('separator');
		expect(result.stdout).toContain('registry:ui');
	});

	it('reports unknown components and missing config clearly', async () => {
		const dir = await initProject();
		const unknown = runCli(['add', 'not-a-component', '--no-install'], dir);
		expect(unknown.status).toBe(1);
		expect(unknown.stderr).toContain('Unknown component "not-a-component"');
		expect(unknown.stderr).toContain('button');

		const bare = await createProject();
		const noConfig = runCli(['add', 'button', '--no-install'], bare);
		expect(noConfig.status).toBe(1);
		expect(noConfig.stderr).toContain('components.json');
	});

	it('installs registry dependencies before dependents', async () => {
		const dir = await initProject();
		const customRegistry = await createCustomRegistry([
			{
				name: 'base',
				type: 'registry:ui',
				description: 'Base',
				files: { 'components/base/base.svelte': '<p>base</p>' }
			},
			{
				name: 'composed',
				type: 'registry:ui',
				description: 'Composed',
				files: { 'components/composed/composed.svelte': '<p>composed</p>' },
				registryDependencies: ['base']
			}
		]);

		const result = runCli(['add', 'composed', '--registry', customRegistry, '--no-install'], dir);
		expect(result.status, result.stderr).toBe(0);
		expect(await readFile(path.join(dir, 'src/lib/components/ui/base/base.svelte'), 'utf8')).toBe(
			'<p>base</p>'
		);
		expect(
			await readFile(path.join(dir, 'src/lib/components/ui/composed/composed.svelte'), 'utf8')
		).toBe('<p>composed</p>');
		expect(result.stdout.indexOf('base/base.svelte')).toBeLessThan(
			result.stdout.indexOf('composed/composed.svelte')
		);
	});

	it('rejects registry items with path traversal targets', async () => {
		const dir = await initProject();
		const evilRegistry = await mkdtemp(path.join(os.tmpdir(), 'your-ui-evil-'));
		tempDirs.push(evilRegistry);
		await writeFile(
			path.join(evilRegistry, 'registry.json'),
			JSON.stringify({
				name: 'evil',
				items: [
					{
						name: 'evil',
						type: 'registry:ui',
						description: 'Escapes project',
						files: [
							{
								path: 'evil.svelte',
								type: 'registry:ui',
								target: '../../../escaped.svelte'
							}
						],
						dependencies: [],
						registryDependencies: []
					}
				]
			})
		);
		await writeFile(path.join(evilRegistry, 'evil.svelte'), 'bad');

		const result = runCli(['add', 'evil', '--registry', evilRegistry, '--no-install'], dir);
		expect(result.status).toBe(1);
		expect(result.stderr).toMatch(/safe relative path/);
		await expect(
			readFile(path.join(path.dirname(dir), 'escaped.svelte'), 'utf8')
		).rejects.toThrow();
	});
});
