#!/usr/bin/env node
import { parseArgs } from 'node:util';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { runAdd } from './commands/add.ts';
import { runInit } from './commands/init.ts';
import { runList } from './commands/list.ts';
import { CLI_BIN, CLI_PACKAGE, CLI_VERSION } from './config/placeholders.ts';

const HELP = `${CLI_PACKAGE} (${CLI_BIN}) — source-first component CLI

Usage:
  ${CLI_BIN} init [--cwd <dir>] [--registry <url|folder>] [--css <path>] [--yes] [--overwrite]
  ${CLI_BIN} add <component...> [--cwd <dir>] [--registry <url|folder>] [--overwrite] [--dry-run] [--no-install]
  ${CLI_BIN} list [--cwd <dir>] [--registry <url|folder>]

Options:
  --cwd <dir>         Project folder (default: current folder)
  --registry <spec>   Registry URL or local registry folder
  --css <path>        Tailwind CSS entry (init only)
  --yes               Accept prompts without asking
  --overwrite         Replace existing files; local edits may be lost
  --dry-run           Show the add plan without writing files (add only)
  --no-install        Update package.json but do not run the package manager (add only)
  -h, --help          Show this help
  -v, --version       Show the version
`;

export interface CliIo {
	log: (message: string) => void;
	error: (message: string) => void;
}

export async function runCli(argv: string[], io: CliIo = console): Promise<number> {
	let parsed;
	try {
		parsed = parseArgs({
			args: argv,
			allowPositionals: true,
			options: {
				cwd: { type: 'string' },
				registry: { type: 'string' },
				css: { type: 'string' },
				yes: { type: 'boolean' },
				overwrite: { type: 'boolean' },
				'dry-run': { type: 'boolean' },
				'no-install': { type: 'boolean' },
				help: { type: 'boolean', short: 'h' },
				version: { type: 'boolean', short: 'v' }
			}
		});
	} catch (error) {
		io.error((error as Error).message);
		io.error(`Run "${CLI_BIN} --help" for usage.`);
		return 1;
	}

	const { values, positionals } = parsed;
	if (values.help || positionals.length === 0) {
		io.log(HELP);
		return values.help || positionals.length === 0 ? 0 : 1;
	}
	if (values.version) {
		io.log(CLI_VERSION);
		return 0;
	}

	const [command, ...rest] = positionals;
	const cwd = values.cwd ? path.resolve(values.cwd) : process.cwd();
	const common = {
		cwd,
		...(values.registry ? { registry: values.registry } : {})
	};

	if (command === 'init') {
		if (rest.length > 0) {
			io.error(`init does not accept arguments: ${rest.join(' ')}`);
			return 1;
		}
		return runInit({
			...common,
			...(values.css ? { css: values.css } : {}),
			yes: Boolean(values.yes),
			overwrite: Boolean(values.overwrite)
		});
	}
	if (command === 'add') {
		return runAdd({
			...common,
			names: rest,
			overwrite: Boolean(values.overwrite),
			dryRun: Boolean(values['dry-run']),
			noInstall: Boolean(values['no-install']),
			yes: Boolean(values.yes)
		});
	}
	if (command === 'list') {
		if (rest.length > 0) {
			io.error(`list does not accept arguments: ${rest.join(' ')}`);
			return 1;
		}
		return runList(common);
	}

	io.error(`Unknown command: ${command}`);
	io.error(`Run "${CLI_BIN} --help" for usage.`);
	return 1;
}

const invokedPath = process.argv[1];
if (invokedPath && import.meta.url === pathToFileURL(invokedPath).href) {
	const exitCode = await runCli(process.argv.slice(2));
	process.exitCode = exitCode;
}
