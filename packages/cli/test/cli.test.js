import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const cli = path.resolve(import.meta.dirname, '../src/cli.js');

function project() {
	const dir = mkdtempSync(path.join(tmpdir(), 'iui-'));
	writeFileSync(path.join(dir, 'package.json'), '{"name":"app"}\n');
	return dir;
}

const run = (cwd, ...args) =>
	spawnSync(process.execPath, [cli, ...args, '--cwd', cwd], { encoding: 'utf8' });
const read = (dir, file) => readFileSync(path.join(dir, file), 'utf8');

test('init imports the styles once, before and after Tailwind', () => {
	const dir = project();
	run(dir, 'init');
	const css = read(dir, 'src/app.css');
	run(dir, 'init');
	assert.equal(read(dir, 'src/app.css'), css);
	assert.match(css, /layers\.css[\s\S]*layer\.css[\s\S]*ui\.css/);
});

test('add --all copies every component and indexes its styles', () => {
	const dir = project();
	run(dir, 'init');
	const result = run(dir, 'add', '--all', '--no-install');
	assert.equal(result.status, 0, result.stderr);
	const listed = run(dir, 'list').stdout.trim().split('\n');
	const folders = readdirSync(path.join(dir, 'src/lib/components/ui'));
	for (const name of listed) assert.ok(folders.includes(name), name);
	assert.match(read(dir, 'src/lib/components/ui/ui.css'), /web\.css[\s\S]*components\.css/);
});

test('add brings dependencies and keeps local edits', () => {
	const dir = project();
	run(dir, 'init');
	run(dir, 'add', 'date-picker', '--no-install');
	const file = 'src/lib/components/ui/calendar/calendar-month.svelte';
	writeFileSync(path.join(dir, file), 'mine\n');
	const refused = run(dir, 'add', 'calendar', '--no-install');
	assert.equal(refused.status, 1);
	assert.equal(read(dir, file), 'mine\n');
	assert.equal(run(dir, 'add', 'calendar', '--overwrite', '--no-install').status, 0);
	assert.notEqual(read(dir, file), 'mine\n');
});

test('rejects unknown names and paths outside the project', () => {
	const dir = project();
	assert.equal(run(dir, 'init', '--dir', '../out').status, 1);
	run(dir, 'init');
	assert.equal(run(dir, 'add', '../x', '--no-install').status, 1);
});

test('adding a component keeps an edited dependency', () => {
	const dir = project();
	run(dir, 'init');
	run(dir, 'add', 'calendar', '--no-install');
	const file = 'src/lib/components/ui/calendar/calendar-month.svelte';
	writeFileSync(path.join(dir, file), 'mine\n');
	const result = run(dir, 'add', 'date-picker', '--overwrite', '--no-install');
	assert.equal(result.status, 0, result.stderr);
	assert.equal(read(dir, file), 'mine\n');
});

test('init uses the stylesheet that imports Tailwind', () => {
	const dir = project();
	mkdirSync(path.join(dir, 'src/routes'), { recursive: true });
	writeFileSync(path.join(dir, 'src/routes/layout.css'), "@import 'tailwindcss';\n");
	run(dir, 'init');
	assert.match(read(dir, 'src/routes/layout.css'), /ui\.css/);
});
