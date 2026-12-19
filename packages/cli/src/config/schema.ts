import { CONFIG_SCHEMA_URL, REGISTRY_URL } from './placeholders.ts';
import { isSafeRelativePath } from '../registry/schema.ts';

export interface ComponentsConfig {
	$schema?: string;
	style: string;
	tailwind: {
		css: string;
		baseColor: string;
	};
	aliases: {
		components: string;
		ui: string;
		utils: string;
		styles: string;
	};
	registry: string;
}

export class ConfigValidationError extends Error {
	readonly issues: string[];

	constructor(issues: string[]) {
		super(`Invalid components.json:\n${issues.map((issue) => `- ${issue}`).join('\n')}`);
		this.name = 'ConfigValidationError';
		this.issues = issues;
	}
}

export function createDefaultConfig(
	aliases: ComponentsConfig['aliases'],
	css: string
): ComponentsConfig {
	return {
		$schema: CONFIG_SCHEMA_URL,
		style: 'default',
		tailwind: {
			css,
			baseColor: 'neutral'
		},
		aliases,
		registry: REGISTRY_URL
	};
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidAlias(alias: string): boolean {
	let relative: string;
	if (alias === '$lib' || alias === '#lib') return true;
	if (alias.startsWith('$lib/') || alias.startsWith('#lib/')) {
		relative = alias.slice(5);
	} else if (alias === 'src') {
		return true;
	} else if (alias.startsWith('./src/')) {
		relative = alias.slice(2);
	} else if (alias.startsWith('src/')) {
		relative = alias;
	} else {
		return false;
	}
	return relative
		.split('/')
		.every(
			(segment) =>
				segment.length > 0 &&
				segment !== '.' &&
				segment !== '..' &&
				/^[A-Za-z0-9._-]+$/.test(segment)
		);
}

export function validateComponentsConfig(value: unknown): ComponentsConfig {
	const issues: string[] = [];
	if (!isRecord(value)) {
		throw new ConfigValidationError(['config must be an object']);
	}

	if (value.$schema !== undefined && typeof value.$schema !== 'string') {
		issues.push('$schema must be a string when present');
	}
	if (typeof value.style !== 'string' || value.style.trim().length === 0) {
		issues.push('style must be a non-empty string');
	}

	const tailwind = value.tailwind;
	if (!isRecord(tailwind)) {
		issues.push('tailwind must be an object');
	} else {
		if (typeof tailwind.css !== 'string' || !isSafeRelativePath(tailwind.css)) {
			issues.push('tailwind.css must be a safe relative path');
		}
		if (typeof tailwind.baseColor !== 'string' || tailwind.baseColor.trim().length === 0) {
			issues.push('tailwind.baseColor must be a non-empty string');
		}
	}

	const aliases = value.aliases;
	if (!isRecord(aliases)) {
		issues.push('aliases must be an object');
	} else {
		for (const key of ['components', 'ui', 'utils', 'styles'] as const) {
			const alias = aliases[key];
			if (typeof alias !== 'string' || !isValidAlias(alias)) {
				issues.push(
					`aliases.${key} must start with $lib, #lib, ./src, or src and must not contain ".."`
				);
			}
		}
	}

	if (typeof value.registry !== 'string' || value.registry.trim().length === 0) {
		issues.push('registry must be a non-empty string');
	}

	if (issues.length > 0) throw new ConfigValidationError(issues);

	const typedAliases = aliases as unknown as ComponentsConfig['aliases'];
	const typedTailwind = tailwind as unknown as ComponentsConfig['tailwind'];
	return {
		...(typeof value.$schema === 'string' ? { $schema: value.$schema } : {}),
		style: value.style as string,
		tailwind: {
			css: typedTailwind.css,
			baseColor: typedTailwind.baseColor
		},
		aliases: {
			components: typedAliases.components,
			ui: typedAliases.ui,
			utils: typedAliases.utils,
			styles: typedAliases.styles
		},
		registry: value.registry as string
	};
}
