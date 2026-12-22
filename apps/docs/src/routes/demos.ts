import type { Component } from 'svelte';

const modules = import.meta.glob<{ default: Component }>('../demos/*.svelte', { eager: true });

export const demos = new Map(
	Object.entries(modules).map(([file, module]) => [
		file.slice('../demos/'.length, -'.svelte'.length),
		module.default
	])
);

export const names = [...demos.keys()].sort();
