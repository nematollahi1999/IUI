import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RegistryValidationError } from '../packages/cli/src/registry/schema.ts';
import { safeJoin } from '../packages/cli/src/utils/paths.ts';
import { validateRegistrySource } from './validate-registry.ts';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function argValue(args: string[], name: string): string | undefined {
	const index = args.indexOf(name);
	return index >= 0 ? args[index + 1] : undefined;
}

async function main(): Promise<void> {
	const args = process.argv.slice(2);
	const registryDir = path.resolve(argValue(args, '--registry') ?? path.join(repoRoot, 'registry'));
	const outDir = path.resolve(argValue(args, '--out') ?? path.join(repoRoot, 'dist', 'registry'));

	if (outDir === repoRoot || outDir === path.dirname(repoRoot)) {
		throw new Error(`Refusing to use ${outDir} as the registry output folder.`);
	}

	const { manifest } = await validateRegistrySource(registryDir);

	await rm(outDir, { recursive: true, force: true });
	await mkdir(outDir, { recursive: true });

	const items = [];
	for (const item of manifest.items) {
		const files = [];
		for (const file of item.files) {
			const sourcePath = safeJoin(registryDir, file.path);
			files.push({ ...file, content: await readFile(sourcePath, 'utf8') });
		}
		const outputItem = { ...item, files };
		await writeFile(
			path.join(outDir, `${item.name}.json`),
			`${JSON.stringify(outputItem, null, '\t')}\n`,
			'utf8'
		);
		items.push({ name: item.name, type: item.type, description: item.description });
	}

	const index = { name: manifest.name, items };
	await writeFile(
		path.join(outDir, 'index.json'),
		`${JSON.stringify(index, null, '\t')}\n`,
		'utf8'
	);

	console.log(`Built registry with ${items.length} item(s) in ${outDir}`);
}

main().catch((error: unknown) => {
	if (error instanceof RegistryValidationError) {
		for (const issue of error.issues) console.error(`error: ${issue}`);
	} else {
		console.error((error as Error).message);
	}
	process.exitCode = 1;
});
