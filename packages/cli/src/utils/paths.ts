import path from 'node:path';

export class PathTraversalError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'PathTraversalError';
	}
}

export function toPosix(filePath: string): string {
	return filePath.split(path.sep).join('/');
}

export function isInsideDirectory(parent: string, candidate: string): boolean {
	const relative = path.relative(parent, candidate);
	return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

export function safeJoin(baseDir: string, relativePath: string): string {
	if (
		relativePath.length === 0 ||
		path.isAbsolute(relativePath) ||
		relativePath.includes('\\') ||
		relativePath.split('/').some((segment) => segment === '..' || segment === '')
	) {
		throw new PathTraversalError(`Unsafe relative path: ${relativePath}`);
	}
	const resolvedBase = path.resolve(baseDir);
	const resolved = path.resolve(resolvedBase, relativePath);
	if (!isInsideDirectory(resolvedBase, resolved)) {
		throw new PathTraversalError(`Path escapes target directory: ${relativePath}`);
	}
	return resolved;
}

/**
 * Resolve a consumer alias such as `$lib/components/ui`, `#lib/components/ui`, or
 * `src/lib/components/ui` to an absolute directory inside the project root.
 */
export function resolveAliasPath(alias: string, projectRoot: string): string {
	let relative: string;
	if (alias === '$lib' || alias === '#lib') {
		relative = 'src/lib';
	} else if (alias.startsWith('$lib/') || alias.startsWith('#lib/')) {
		relative = `src/lib/${alias.slice(5)}`;
	} else if (alias.startsWith('./src/')) {
		relative = alias.slice(2);
	} else if (alias === 'src' || alias.startsWith('src/')) {
		relative = alias;
	} else {
		throw new PathTraversalError(`Unsupported alias: ${alias}`);
	}
	const root = path.resolve(projectRoot);
	const resolved = safeJoin(root, relative);
	if (!isInsideDirectory(root, resolved)) {
		throw new PathTraversalError(`Alias escapes project root: ${alias}`);
	}
	return resolved;
}

export function relativeImportPath(fromFile: string, toFile: string): string {
	const relative = toPosix(path.relative(path.dirname(fromFile), toFile));
	if (!relative.startsWith('.')) return `./${relative}`;
	return relative;
}
