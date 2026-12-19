import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

let tempCounter = 0;

export async function pathExists(filePath: string): Promise<boolean> {
	try {
		await readFile(filePath);
		return true;
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false;
		if ((error as NodeJS.ErrnoException).code === 'EISDIR') return true;
		throw error;
	}
}

export async function readFileIfExists(filePath: string): Promise<string | null> {
	try {
		return await readFile(filePath, 'utf8');
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
		throw error;
	}
}

export async function readJsonFile(filePath: string): Promise<unknown> {
	const raw = await readFile(filePath, 'utf8');
	try {
		return JSON.parse(raw) as unknown;
	} catch {
		throw new Error(`Could not parse JSON in ${filePath}`);
	}
}

/** Write through a temp file in the same directory, then rename. */
export async function atomicWriteFile(filePath: string, content: string): Promise<void> {
	await mkdir(path.dirname(filePath), { recursive: true });
	tempCounter += 1;
	const tempPath = `${filePath}.tmp-${process.pid}-${tempCounter}`;
	try {
		await writeFile(tempPath, content, 'utf8');
		await rename(tempPath, filePath);
	} catch (error) {
		await rm(tempPath, { force: true });
		throw error;
	}
}
