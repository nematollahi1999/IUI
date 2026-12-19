<script lang="ts">
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import { Badge } from '#registry/components/badge/index.ts';
	import { Button } from '#registry/components/button/index.ts';
	import { Input } from '#registry/components/input/index.ts';
	import { Textarea } from '#registry/components/textarea/index.ts';
	import { Spinner } from '#registry/components/spinner/index.ts';
	import { Checkbox } from '#registry/components/checkbox/index.ts';
	import { Switch } from '#registry/components/switch/index.ts';
	import { Label } from '#registry/components/label/index.ts';
	import { Separator } from '#registry/components/separator/index.ts';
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
	} from '#registry/components/dialog/index.ts';
	import {
		Popover,
		PopoverArrow,
		PopoverClose,
		PopoverContent,
		PopoverDescription,
		PopoverTitle,
		PopoverTrigger
	} from '#registry/components/popover/index.ts';
	import { Tabs, TabsList, TabsPanel, TabsTab } from '#registry/components/tabs/index.ts';
	import {
		DropdownMenu,
		DropdownMenuContent,
		DropdownMenuGroup,
		DropdownMenuItem,
		DropdownMenuLabel,
		DropdownMenuSeparator,
		DropdownMenuShortcut,
		DropdownMenuTrigger
	} from '#registry/components/dropdown-menu/index.ts';
	import {
		Select,
		SelectContent,
		SelectGroup,
		SelectGroupLabel,
		SelectItem,
		SelectLabel,
		SelectSeparator,
		SelectTrigger,
		SelectValue
	} from '#registry/components/select/index.ts';
	import {
		Tooltip,
		TooltipArrow,
		TooltipContent,
		TooltipShortcut,
		TooltipTrigger
	} from '#registry/components/tooltip/index.ts';
	import {
		Accordion,
		AccordionHeader,
		AccordionItem,
		AccordionPanel,
		AccordionTrigger
	} from '#registry/components/accordion/index.ts';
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
	} from '#registry/components/combobox/index.ts';

	type Theme = 'light' | 'dark';

	let theme = $state<Theme>('light');
	let name = $state('');
	let notes = $state('');
	let updates = $state(true);
	let notifications = $state(false);
	let framework = $state<string | null>('sveltekit');

	const frameworks = [
		{ value: 'sveltekit', label: 'SvelteKit' },
		{ value: 'next', label: 'Next.js' },
		{ value: 'nuxt', label: 'Nuxt' },
		{ value: 'remix', label: 'Remix' }
	];

	onMount(() => {
		const current = document.documentElement.dataset.theme;
		if (current === 'dark' || current === 'light') {
			theme = current;
		}
	});

	function setTheme(next: Theme) {
		theme = next;
		document.documentElement.dataset.theme = next;
	}
</script>

<svelte:head>
	<title>Components · Component Registry Docs</title>
	<meta
		name="description"
		content="Live examples of the Tier 1 and UI SDK-backed Tier 2 components from the canonical registry source."
	/>
</svelte:head>

<div class="min-h-dvh bg-background text-foreground">
	<header class="border-b border-border bg-surface">
		<div class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-4">
			<a
				href={resolve('/')}
				class="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
			>
				&larr; Overview
			</a>
			<div class="flex items-center gap-2" role="group" aria-label="Theme">
				<button
					type="button"
					aria-pressed={theme === 'light'}
					onclick={() => setTheme('light')}
					class={[
						'inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors',
						theme === 'light'
							? 'bg-primary text-primary-foreground'
							: 'text-muted-foreground hover:bg-muted hover:text-foreground'
					]}
				>
					Light
				</button>
				<button
					type="button"
					aria-pressed={theme === 'dark'}
					onclick={() => setTheme('dark')}
					class={[
						'inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors',
						theme === 'dark'
							? 'bg-primary text-primary-foreground'
							: 'text-muted-foreground hover:bg-muted hover:text-foreground'
					]}
				>
					Dark
				</button>
			</div>
		</div>
	</header>

	<main class="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-12">
		<section class="flex flex-col gap-3">
			<p class="text-sm font-medium tracking-wide text-muted-foreground uppercase">
				Tier 1 and UI SDK components
			</p>
			<h1 class="font-serif text-4xl tracking-display">Components</h1>
			<p class="max-w-2xl text-muted-foreground">
				Live examples rendered from the canonical registry source through the <code>#registry</code>
				alias. These examples use the same source files that consumers will install.
			</p>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Button</h2>
				<p class="text-sm text-muted-foreground">
					Native button with five visual variants and four sizes. The default type is
					<code>button</code>.
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-3" aria-label="Button variants">
				<Button variant="primary">Primary</Button>
				<Button variant="secondary">Secondary</Button>
				<Button variant="outline">Outline</Button>
				<Button variant="ghost">Ghost</Button>
				<Button variant="destructive">Destructive</Button>
			</div>

			<Separator />

			<div class="flex flex-wrap items-center gap-3" aria-label="Button sizes">
				<Button size="sm">Small</Button>
				<Button size="md">Medium</Button>
				<Button size="lg">Large</Button>
				<Button size="icon" aria-label="Add item">
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						aria-hidden="true"
					>
						<path d="M12 5v14M5 12h14" stroke-linecap="round" />
					</svg>
				</Button>
				<Button disabled>Disabled</Button>
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Input, Label, and Badge</h2>
				<p class="text-sm text-muted-foreground">
					Native inputs with label support, bindable value, disabled state, and invalid state.
				</p>
			</div>

			<div class="grid gap-5 sm:grid-cols-2">
				<div class="flex flex-col gap-2">
					<Label for="display-name">Display name</Label>
					<Input id="display-name" bind:value={name} placeholder="Ada Lovelace" />
					<p class="text-sm text-muted-foreground">
						Bound value: <code class="font-mono text-foreground">{name || '(empty)'}</code>
					</p>
				</div>

				<div class="flex flex-col gap-2">
					<Label for="disabled-email">Disabled email</Label>
					<Input id="disabled-email" type="email" placeholder="you@example.com" disabled />
				</div>

				<div class="flex flex-col gap-2 sm:col-span-2">
					<Label for="invalid-email">Invalid email</Label>
					<Input
						id="invalid-email"
						type="email"
						value="not-an-email"
						aria-invalid="true"
						aria-describedby="invalid-email-error"
					/>
					<p id="invalid-email-error" class="text-sm text-destructive">
						Enter a valid email address.
					</p>
				</div>
			</div>

			<Separator />

			<div class="flex flex-wrap items-center gap-2" aria-label="Badge variants">
				<Badge>Default</Badge>
				<Badge variant="primary">Primary</Badge>
				<Badge variant="outline">Outline</Badge>
				<Badge variant="destructive">Destructive</Badge>
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Textarea</h2>
				<p class="text-sm text-muted-foreground">
					Multi-line text input with label support, bindable value, disabled state, and invalid
					state.
				</p>
			</div>

			<div class="grid gap-5 sm:grid-cols-2">
				<div class="flex flex-col gap-2">
					<Label for="release-notes">Release notes</Label>
					<Textarea
						id="release-notes"
						bind:value={notes}
						placeholder="What changed in this release?"
					/>
					<p class="text-sm text-muted-foreground">
						Characters: <code class="font-mono text-foreground">{notes.length}</code>
					</p>
				</div>

				<div class="flex flex-col gap-2">
					<Label for="disabled-notes">Disabled notes</Label>
					<Textarea id="disabled-notes" placeholder="Read only for now" disabled />
				</div>

				<div class="flex flex-col gap-2 sm:col-span-2">
					<Label for="invalid-bio">Invalid bio</Label>
					<Textarea
						id="invalid-bio"
						value="Too long"
						aria-invalid="true"
						aria-describedby="invalid-bio-error"
					/>
					<p id="invalid-bio-error" class="text-sm text-destructive">
						Shorten the bio to 120 characters.
					</p>
				</div>
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Spinner</h2>
				<p class="text-sm text-muted-foreground">
					Loading indicator with a status role, three sizes, and a configurable accessible label.
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-6">
				<Spinner size="sm" label="Loading small" />
				<Spinner size="md" label="Loading medium" />
				<Spinner size="lg" label="Loading large" />
				<Spinner label="Saving" class="text-primary" />
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Checkbox and Switch</h2>
				<p class="text-sm text-muted-foreground">
					Native checkbox and switch-role toggle button with bindable checked state.
				</p>
			</div>

			<div class="flex flex-col gap-4">
				<label class="flex items-center gap-2 text-sm" for="updates-checkbox">
					<Checkbox id="updates-checkbox" bind:checked={updates} />
					Receive product updates
				</label>
				<p class="text-sm text-muted-foreground">
					Updates enabled: <code class="font-mono text-foreground">{updates}</code>
				</p>

				<label class="flex items-center gap-2 text-sm" for="terms-checkbox">
					<Checkbox id="terms-checkbox" indeterminate />
					Accept terms (partially selected)
				</label>

				<label class="flex items-center gap-2 text-sm" for="locked-checkbox">
					<Checkbox id="locked-checkbox" checked disabled />
					Locked option
				</label>

				<Separator />

				<div class="flex items-center gap-3">
					<Switch bind:checked={notifications} aria-label="Email notifications" />
					<span class="text-sm">Email notifications</span>
				</div>
				<p class="text-sm text-muted-foreground">
					Notifications enabled: <code class="font-mono text-foreground">{notifications}</code>
				</p>
				<Switch checked disabled aria-label="Locked switch" />
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Separator</h2>
				<p class="text-sm text-muted-foreground">
					Horizontal and vertical separators with decorative mode.
				</p>
			</div>

			<div class="flex flex-col gap-3">
				<p class="text-sm text-muted-foreground">Content above the horizontal separator.</p>
				<Separator />
				<p class="text-sm text-muted-foreground">Content below the horizontal separator.</p>
			</div>

			<div class="flex h-12 items-center gap-4">
				<span class="text-sm">Start</span>
				<Separator orientation="vertical" />
				<span class="text-sm">End</span>
			</div>

			<p class="text-sm text-muted-foreground">Decorative separator below.</p>
			<Separator decorative />
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Dialog</h2>
				<p class="text-sm text-muted-foreground">
					Modal dialog with focus trapping, Escape dismissal, and focus return to the trigger.
				</p>
			</div>

			<div>
				<Dialog>
					<DialogTrigger>Edit profile</DialogTrigger>
					<DialogBackdrop />
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Edit profile</DialogTitle>
							<DialogDescription>
								Make changes to your profile here. Your changes are saved when you press Save.
							</DialogDescription>
						</DialogHeader>
						<div class="grid gap-2">
							<Label for="dialog-display-name">Dialog display name</Label>
							<Input id="dialog-display-name" value="Ada Lovelace" />
						</div>
						<DialogFooter>
							<DialogClose>Cancel</DialogClose>
							<DialogClose variant="primary">Save changes</DialogClose>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Popover</h2>
				<p class="text-sm text-muted-foreground">
					Positioned panel for short tasks, with focus management and dismissal.
				</p>
			</div>

			<div>
				<Popover>
					<PopoverTrigger>Share document</PopoverTrigger>
					<PopoverContent>
						<PopoverArrow />
						<PopoverTitle>Share this document</PopoverTitle>
						<PopoverDescription>Anyone with the link can view it.</PopoverDescription>
						<div class="grid gap-2">
							<Label for="popover-link">Share link</Label>
							<Input id="popover-link" readonly value="https://example.com/d/roadmap" />
						</div>
						<div class="flex justify-end gap-2">
							<PopoverClose>Cancel</PopoverClose>
							<PopoverClose variant="primary">Copy link</PopoverClose>
						</div>
					</PopoverContent>
				</Popover>
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Tabs</h2>
				<p class="text-sm text-muted-foreground">
					Tabbed sections with arrow-key navigation and one visible panel at a time.
				</p>
			</div>

			<Tabs defaultValue="account">
				<TabsList aria-label="Settings">
					<TabsTab value="account">Account</TabsTab>
					<TabsTab value="password">Password</TabsTab>
					<TabsTab value="notifications" disabled>Notifications</TabsTab>
				</TabsList>
				<TabsPanel value="account">
					<div class="rounded-lg border border-border bg-background p-4">
						<p class="font-medium">Account</p>
						<p class="text-muted-foreground">Manage your profile and contact details.</p>
					</div>
				</TabsPanel>
				<TabsPanel value="password">
					<div class="rounded-lg border border-border bg-background p-4">
						<p class="font-medium">Password</p>
						<p class="text-muted-foreground">Choose a new password for your account.</p>
					</div>
				</TabsPanel>
				<TabsPanel value="notifications">
					<div class="rounded-lg border border-border bg-background p-4">
						<p class="font-medium">Notifications</p>
					</div>
				</TabsPanel>
			</Tabs>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Dropdown Menu</h2>
				<p class="text-sm text-muted-foreground">
					Action menu with groups, labels, separators, and keyboard navigation.
				</p>
			</div>

			<div>
				<DropdownMenu>
					<DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
					<DropdownMenuContent align="start">
						<DropdownMenuGroup>
							<DropdownMenuLabel>My account</DropdownMenuLabel>
							<DropdownMenuItem value="profile">
								Profile
								<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
							</DropdownMenuItem>
							<DropdownMenuItem value="settings">
								Settings
								<DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuItem value="share">Share</DropdownMenuItem>
						<DropdownMenuItem value="archive" disabled>Archive</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem value="delete" destructive>Delete account</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Select</h2>
				<p class="text-sm text-muted-foreground">
					Single-value select with keyboard navigation, typeahead, and form support.
				</p>
			</div>

			<div class="w-full max-w-xs">
				<Select placeholder="Select a role" defaultValue="editor" name="role">
					<SelectLabel>Role</SelectLabel>
					<SelectTrigger class="mt-1.5">
						<SelectValue />
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							aria-hidden="true"
						>
							<path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
						</svg>
					</SelectTrigger>
					<SelectContent align="start">
						<SelectGroup>
							<SelectGroupLabel>Workspace</SelectGroupLabel>
							<SelectItem value="viewer">Viewer</SelectItem>
							<SelectItem value="editor">Editor</SelectItem>
							<SelectItem value="admin" disabled>Admin</SelectItem>
						</SelectGroup>
						<SelectSeparator />
						<SelectItem value="billing">Billing</SelectItem>
					</SelectContent>
				</Select>
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Tooltip</h2>
				<p class="text-sm text-muted-foreground">
					Short hint on hover and keyboard focus, with placement and an optional shortcut.
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-3">
				<Tooltip>
					<TooltipTrigger>Save draft</TooltipTrigger>
					<TooltipContent>
						Save your changes
						<TooltipArrow />
					</TooltipContent>
				</Tooltip>
				<Tooltip shortcut="mod+k">
					<TooltipTrigger>Search</TooltipTrigger>
					<TooltipContent>
						Open search
						<TooltipShortcut />
					</TooltipContent>
				</Tooltip>
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Accordion</h2>
				<p class="text-sm text-muted-foreground">
					Stacked headings that show and hide their panels from the keyboard.
				</p>
			</div>

			<div class="max-w-lg">
				<Accordion defaultValue={['shipping']}>
					<AccordionItem value="shipping">
						<AccordionHeader>
							<AccordionTrigger>
								Shipping options
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.75"
									aria-hidden="true"
								>
									<path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
								</svg>
							</AccordionTrigger>
						</AccordionHeader>
						<AccordionPanel>Orders arrive in five to seven days.</AccordionPanel>
					</AccordionItem>
					<AccordionItem value="returns">
						<AccordionHeader>
							<AccordionTrigger>
								Returns
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.75"
									aria-hidden="true"
								>
									<path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
								</svg>
							</AccordionTrigger>
						</AccordionHeader>
						<AccordionPanel>Return items within thirty days.</AccordionPanel>
					</AccordionItem>
				</Accordion>
			</div>
		</section>

		<section class="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs">
			<div class="flex flex-col gap-1">
				<h2 class="font-serif text-2xl">Combobox</h2>
				<p class="text-sm text-muted-foreground">
					Searchable choice with filtering, keyboard navigation, and a selected value.
				</p>
			</div>

			<div class="w-full max-w-xs">
				<Combobox bind:value={framework} name="framework">
					<ComboboxLabel>Framework</ComboboxLabel>
					<div class="flex items-center gap-2">
						<ComboboxInput placeholder="Search frameworks…" />
						<ComboboxTrigger aria-label="Show frameworks">
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.75"
								aria-hidden="true"
							>
								<path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
						</ComboboxTrigger>
					</div>
					<ComboboxContent align="start">
						<ComboboxEmpty>No frameworks found.</ComboboxEmpty>
						<ComboboxList>
							{#each frameworks as option (option.value)}
								<ComboboxItem value={option.value} label={option.label}>
									{option.label}
									<ComboboxItemIndicator>
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="2"
											aria-hidden="true"
										>
											<path d="m5 12 5 5 9-10" stroke-linecap="round" stroke-linejoin="round" />
										</svg>
									</ComboboxItemIndicator>
								</ComboboxItem>
							{/each}
						</ComboboxList>
					</ComboboxContent>
				</Combobox>
				<p class="mt-2 text-sm text-muted-foreground">Selected: {framework ?? 'none'}</p>
			</div>
		</section>
	</main>
</div>
