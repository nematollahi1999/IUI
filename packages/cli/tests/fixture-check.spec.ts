import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const repoRoot = path.resolve(import.meta.dirname, '../../..');
const cliPath = path.resolve(import.meta.dirname, '../src/index.ts');
const registryDir = path.join(repoRoot, 'registry');
const svelteCheck = path.join(repoRoot, 'apps/docs/node_modules/.bin/svelte-check');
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

describe('consumer fixture', () => {
	it(
		'type-checks components installed by the CLI in a SvelteKit-style project',
		{ timeout: 60_000 },
		async () => {
			// The fixture lives inside the workspace so svelte and tailwind-variants
			// resolve from the root node_modules without a network install.
			const tempRoot = path.join(repoRoot, '.tmp');
			await mkdir(tempRoot, { recursive: true });
			const dir = await mkdtemp(path.join(tempRoot, 'fixture-'));
			tempDirs.push(dir);
			await mkdir(path.join(dir, 'src'), { recursive: true });

			await writeFile(
				path.join(dir, 'package.json'),
				`${JSON.stringify(
					{
						name: 'fixture-app',
						private: true,
						type: 'module',
						imports: { '#lib': './src/lib/index.js', '#lib/*': './src/lib/*' },
						dependencies: { svelte: '^5.61.1', '@sveltejs/kit': '^3.5.3' },
						devDependencies: { tailwindcss: '^4.3.5' }
					},
					null,
					'\t'
				)}\n`
			);
			await writeFile(
				path.join(dir, 'src/app.css'),
				"@import '@ui-sdk/core/layer.css';\n@import 'tailwindcss';\n"
			);

			const init = runCli(['init', '--registry', registryDir, '--yes'], dir);
			expect(init.status, init.stderr).toBe(0);
			const add = runCli(
				[
					'add',
					'button',
					'input',
					'label',
					'textarea',
					'badge',
					'separator',
					'spinner',
					'checkbox',
					'switch',
					'dialog',
					'popover',
					'tabs',
					'dropdown-menu',
					'select',
					'tooltip',
					'accordion',
					'combobox',
					'--no-install'
				],
				dir
			);
			expect(add.status, add.stderr).toBe(0);

			await writeFile(
				path.join(dir, 'tsconfig.json'),
				`${JSON.stringify(
					{
						compilerOptions: {
							target: 'ES2022',
							module: 'ESNext',
							moduleResolution: 'Bundler',
							strict: true,
							verbatimModuleSyntax: true,
							skipLibCheck: true,
							noEmit: true,
							allowImportingTsExtensions: true,
							lib: ['ES2022', 'DOM', 'DOM.Iterable'],
							types: ['svelte'],
							paths: { '#lib/*': ['./src/lib/*'] }
						},
						include: ['src/**/*.ts', 'src/**/*.svelte']
					},
					null,
					'\t'
				)}\n`
			);
			const pkg = JSON.parse(await readFile(path.join(dir, 'package.json'), 'utf8')) as {
				dependencies: Record<string, string>;
			};
			expect(pkg.dependencies['@ui-sdk/core']).toBe('0.1.0-beta.25');
			expect(pkg.dependencies['@ui-sdk/svelte']).toBe('0.1.0-beta.25');

			await writeFile(
				path.join(dir, 'src/App.svelte'),
				`<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Input } from '#lib/components/ui/input/index.ts';
	import { Label } from '#lib/components/ui/label/index.ts';
	import { Textarea } from '#lib/components/ui/textarea/index.ts';
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { Separator } from '#lib/components/ui/separator/index.ts';
	import { Spinner } from '#lib/components/ui/spinner/index.ts';
	import { Checkbox } from '#lib/components/ui/checkbox/index.ts';
	import { Switch } from '#lib/components/ui/switch/index.ts';
	import {
		Dialog,
		DialogBackdrop,
		DialogClose,
		DialogContent,
		DialogDescription,
		DialogFooter,
		DialogHeader,
		DialogTitle,
		DialogTrigger
	} from '#lib/components/ui/dialog/index.ts';
	import {
		Popover,
		PopoverClose,
		PopoverContent,
		PopoverDescription,
		PopoverTitle,
		PopoverTrigger
	} from '#lib/components/ui/popover/index.ts';
	import { Tabs, TabsList, TabsPanel, TabsTab } from '#lib/components/ui/tabs/index.ts';
	import {
		DropdownMenu,
		DropdownMenuContent,
		DropdownMenuGroup,
		DropdownMenuItem,
		DropdownMenuLabel,
		DropdownMenuTrigger
	} from '#lib/components/ui/dropdown-menu/index.ts';
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectLabel,
		SelectTrigger,
		SelectValue
	} from '#lib/components/ui/select/index.ts';
	import {
		Tooltip,
		TooltipContent,
		TooltipTrigger
	} from '#lib/components/ui/tooltip/index.ts';
	import {
		Accordion,
		AccordionHeader,
		AccordionItem,
		AccordionPanel,
		AccordionTrigger
	} from '#lib/components/ui/accordion/index.ts';
	import {
		Combobox,
		ComboboxContent,
		ComboboxEmpty,
		ComboboxInput,
		ComboboxItem,
		ComboboxItemIndicator,
		ComboboxLabel,
		ComboboxList,
		ComboboxTrigger
	} from '#lib/components/ui/combobox/index.ts';

	let name = $state('Ada');
let notes = $state('');
let accepted = $state(false);
let enabled = $state(false);
</script>

<Label for="name">Name</Label>
<Input id="name" bind:value={name} aria-invalid={false} />
<Label for="notes">Notes</Label>
<Textarea id="notes" bind:value={notes} aria-invalid={false} rows={4} />
<Button variant="primary" size="lg" disabled={false}>Save</Button>
<Badge variant="outline">Beta</Badge>
<Separator orientation="vertical" />
<Spinner size="lg" label="Saving" />
<Checkbox bind:checked={accepted} aria-label="Accept" />
<Checkbox indeterminate aria-label="Partial" />
<Switch bind:checked={enabled} aria-label="Enabled" />
<p>{name} {notes} {accepted} {enabled}</p>

<Dialog>
	<DialogTrigger>Open dialog</DialogTrigger>
	<DialogBackdrop />
	<DialogContent>
		<DialogHeader>
			<DialogTitle>Confirm</DialogTitle>
			<DialogDescription>Details</DialogDescription>
		</DialogHeader>
		<DialogFooter><DialogClose>Cancel</DialogClose></DialogFooter>
	</DialogContent>
</Dialog>

<Popover>
	<PopoverTrigger>Details</PopoverTrigger>
	<PopoverContent>
		<PopoverTitle>Title</PopoverTitle>
		<PopoverDescription>Description</PopoverDescription>
		<PopoverClose>Done</PopoverClose>
	</PopoverContent>
</Popover>

<Tabs defaultValue="one">
	<TabsList aria-label="Sections">
		<TabsTab value="one">One</TabsTab>
		<TabsTab value="two">Two</TabsTab>
	</TabsList>
	<TabsPanel value="one">First panel</TabsPanel>
	<TabsPanel value="two">Second panel</TabsPanel>
</Tabs>

<DropdownMenu>
	<DropdownMenuTrigger>Menu</DropdownMenuTrigger>
	<DropdownMenuContent>
		<DropdownMenuGroup>
			<DropdownMenuLabel>Group</DropdownMenuLabel>
			<DropdownMenuItem value="a">Item A</DropdownMenuItem>
		</DropdownMenuGroup>
	</DropdownMenuContent>
</DropdownMenu>

<Select placeholder="Pick one">
	<SelectLabel>Pick</SelectLabel>
	<SelectTrigger><SelectValue /></SelectTrigger>
	<SelectContent>
		<SelectItem value="a">Option A</SelectItem>
	</SelectContent>
</Select>

<Tooltip>
	<TooltipTrigger>Hint</TooltipTrigger>
	<TooltipContent>Help text</TooltipContent>
</Tooltip>

<Accordion>
	<AccordionItem value="one">
		<AccordionHeader><AccordionTrigger>Question</AccordionTrigger></AccordionHeader>
		<AccordionPanel>Answer</AccordionPanel>
	</AccordionItem>
</Accordion>

<Combobox>
	<ComboboxLabel>Choice</ComboboxLabel>
	<ComboboxInput placeholder="Pick one" />
	<ComboboxTrigger aria-label="Show choices" />
	<ComboboxContent>
		<ComboboxEmpty>No choices.</ComboboxEmpty>
		<ComboboxList>
			<ComboboxItem value="a">Option A<ComboboxItemIndicator /></ComboboxItem>
		</ComboboxList>
	</ComboboxContent>
</Combobox>
`
			);

			const check = spawnSync(svelteCheck, ['--tsconfig', path.join(dir, 'tsconfig.json')], {
				cwd: dir,
				encoding: 'utf8'
			});
			const output = `${check.stdout}\n${check.stderr}`;
			expect(check.status, output).toBe(0);
			expect(output).toContain('0 errors and 0 warnings');
		}
	);
});
