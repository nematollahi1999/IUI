// Checks that the registry covers every UI SDK component, and keeps STATUS.md,
// the docs stylesheet and the Storybook stories in step with it. `--check` fails instead of writing.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import * as prettier from 'prettier';

const root = path.resolve(import.meta.dirname, '..');
const at = (file) => path.join(root, file);
const json = (file) => JSON.parse(readFileSync(at(file), 'utf8'));

// UI SDK entry points that are helpers, not components.
const HELPERS = new Set(
	'agent async-options color date gesture history image number observe overlays primitive shortcuts text-match'.split(
		' '
	)
);

// Components the library adds on top of UI SDK.
const EXTRAS = ['badge', 'card', 'icon', 'spinner', 'table'];

const upstream = Object.keys(json('node_modules/@ui-sdk/svelte/package.json').exports)
	.map((key) => key.replace(/^\.\/?/, ''))
	.filter((name) => name && name !== 'package.json' && !HELPERS.has(name))
	.sort();
const ours = readdirSync(at('registry/components')).sort();

const problems = [];
for (const name of upstream) if (!ours.includes(name)) problems.push(`missing component: ${name}`);
for (const name of ours) {
	if (!upstream.includes(name) && !EXTRAS.includes(name)) problems.push(`not in UI SDK: ${name}`);
}
for (const name of ours) {
	if (!existsSync(at(`apps/docs/src/demos/${name}.svelte`))) problems.push(`no demo: ${name}`);
}
// A variant is one more demo of a component, shown as its own story.
const variants = (name) => {
	const dir = `apps/docs/src/demos/${name}`;
	if (!existsSync(at(dir))) return [];
	return readdirSync(at(dir))
		.filter((file) => file.endsWith('.svelte'))
		.map((file) => file.slice(0, -'.svelte'.length))
		.sort();
};
const pascal = (name, separator = '') =>
	name.replace(
		/(^|-)([a-z])/g,
		(_, dash, letter) => (dash ? separator : '') + letter.toUpperCase()
	);

const wrappers = (name) =>
	readdirSync(at(`registry/components/${name}`))
		.filter((file) => file.endsWith('.svelte'))
		.sort();

// Every part a component exports has to be rendered by one of its demos or wrappers.
let partCount = 0;
for (const name of ours.filter((n) => upstream.includes(n))) {
	const types = readFileSync(at(`node_modules/@ui-sdk/svelte/dist/${name}.d.ts`), 'utf8');
	const files = [name, ...variants(name).map((variant) => `${name}/${variant}`)]
		.map((file) => at(`apps/docs/src/demos/${file}.svelte`))
		.concat(wrappers(name).map((file) => at(`registry/components/${name}/${file}`)))
		.filter(existsSync);
	const source = files.map((file) => readFileSync(file, 'utf8')).join('\n');
	for (const [, part] of types.matchAll(/default as ([A-Za-z]+)/g)) {
		partCount++;
		if (!new RegExp(`<${part}\\b`).test(source)) problems.push(`no demo shows ${part} (${name})`);
	}
}

const { uiSdk } = json('registry/registry.json');
for (const name of ['@ui-sdk/core', '@ui-sdk/svelte']) {
	if (json('package.json').devDependencies[name] !== uiSdk) {
		problems.push(`${name} in package.json differs from registry.json (${uiSdk})`);
	}
}

const rows = ours.map((name) => {
	const source = EXTRAS.includes(name) ? 'IUI' : 'UI SDK';
	const added = wrappers(name).map((file) => `\`${file}\``);
	return `| ${name} | ${source} | ${added.join(', ') || '-'} |`;
});
const table = `| Component | Behavior from | Files IUI adds |\n| --- | --- | --- |\n${rows.join('\n')}`;

// The system theme repeats the dark theme, so write it from there.
const tokens = readFileSync(at('registry/base/tokens.css'), 'utf8');
const dark = tokens.match(/^\[data-theme="dark"\] \{\n([\s\S]*?)\n\}/m)[1];
const nextTokens = tokens.replace(
	/(:root:not\(\[data-theme\]\) \{\n)[\s\S]*?(\n\t\}\n\}\n\/\* \/system-dark)/,
	(_, open, close) => open + dark + close
);
const status = readFileSync(at('STATUS.md'), 'utf8');
const nextStatus = status.replace(
	/<!-- table -->[\s\S]*<!-- \/table -->/,
	`<!-- table -->\n\n${table}\n\n<!-- /table -->`
);
const css = ['tokens', 'components', 'extras'].map((name) => `../../../registry/base/${name}.css`);
const nextCss = [
	`@import '@ui-sdk/core/web.css' layer(ui-defaults);`,
	...css.map((file) => `@import '${file}';`),
	''
].join('\n');

const outputs = [
	['STATUS.md', nextStatus],
	['apps/docs/src/ui.css', nextCss],
	['registry/base/tokens.css', nextTokens]
];
// Stories render the demos, so demos are written only once.
// Storybook types a story by the meta's component, so rendering another one needs a cast.
const SHOW = `\nconst show = (component: Component<Record<string, never>>) => () =>
	({ Component: component }) as never;\n`;
for (const name of ours) {
	const stories = variants(name).map((variant) => [pascal(variant), `${name}/${variant}`]);
	const imports = [['Demo', name], ...stories]
		.map(([id, file]) => `import ${id} from '../../../docs/src/demos/${file}.svelte';`)
		.join('\n');
	const exports = stories
		.map(
			([id]) =>
				`export const ${id}Story: Story = { name: '${id.replace(/(?<=[a-z])(?=[A-Z])/g, ' ')}', render: show(${id}) };`
		)
		.join('\n');
	outputs.push([
		`apps/storybook/src/stories/${name}.stories.ts`,
		`// Generated by scripts/status.js. Edit the demos instead.
import type { Meta, StoryObj } from '@storybook/svelte-vite';
${stories.length ? "import type { Component } from 'svelte';\n" : ''}${imports}

const meta = { title: 'Components/${pascal(name, ' ')}', component: Demo } satisfies Meta<typeof Demo>;

export default meta;

type Story = StoryObj;
${stories.length ? SHOW : ''}
export const Basic: Story = {};
${exports}${exports && '\n'}`
	]);
}

for (let [file, content] of outputs) {
	// Format stories here, so what gets written is what `--check` compares against.
	if (file.endsWith('.ts')) {
		const options = await prettier.resolveConfig(at(file));
		content = await prettier.format(content, { ...options, filepath: at(file) });
	}
	const current = existsSync(at(file)) ? readFileSync(at(file), 'utf8') : '';
	// Prettier pads Markdown tables, so compare without the padding.
	const plain = (text) => text.replace(/ +/g, ' ').replace(/-+/g, '-');
	if (plain(current) === plain(content)) continue;
	if (process.argv.includes('--check')) problems.push(`${file} is out of date: run pnpm sync`);
	else writeFileSync(at(file), content);
}

if (problems.length) {
	console.error(problems.join('\n'));
	process.exitCode = 1;
} else console.log(`${ours.length} components and ${partCount} parts, matching UI SDK ${uiSdk}.`);
