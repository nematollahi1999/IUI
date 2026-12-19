import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { describe, expect, it } from 'vitest';
import { createRemoteRegistry } from '../src/registry/source.ts';

function startServer(routes: Record<string, { status?: number; body: string }>) {
	return new Promise<{ url: string; close: () => Promise<void> }>((resolve) => {
		const server = createServer((request, response) => {
			const route = routes[request.url ?? ''];
			if (!route) {
				response.writeHead(404);
				response.end('not found');
				return;
			}
			response.writeHead(route.status ?? 200, { 'content-type': 'application/json' });
			response.end(route.body);
		});
		server.listen(0, '127.0.0.1', () => {
			const { port } = server.address() as AddressInfo;
			resolve({
				url: `http://127.0.0.1:${port}/r`,
				close: () => new Promise<void>((done) => server.close(() => done()))
			});
		});
	});
}

const index = JSON.stringify({
	name: 'test',
	items: [{ name: 'button', type: 'registry:ui', description: 'Button' }]
});

const button = JSON.stringify({
	name: 'button',
	type: 'registry:ui',
	description: 'Button',
	files: [
		{
			path: 'components/button/button.svelte',
			type: 'registry:ui',
			target: 'button/button.svelte',
			content: '<button>Hi</button>'
		}
	],
	dependencies: ['tailwind-variants'],
	registryDependencies: []
});

describe('remote registry source', () => {
	it('lists items and fetches item JSON with content', async () => {
		const server = await startServer({
			'/r/index.json': { body: index },
			'/r/button.json': { body: button }
		});
		try {
			const source = createRemoteRegistry(server.url);
			const list = await source.list();
			expect(list.items.map((item) => item.name)).toEqual(['button']);
			const item = await source.getItem('button');
			expect(item.files[0]?.content).toBe('<button>Hi</button>');
		} finally {
			await server.close();
		}
	});

	it('reports HTTP failures clearly', async () => {
		const server = await startServer({});
		try {
			const source = createRemoteRegistry(server.url);
			await expect(source.getItem('button')).rejects.toThrow(/404/);
		} finally {
			await server.close();
		}
	});

	it('requires file content in remote items', async () => {
		const missingContent = JSON.stringify({
			...JSON.parse(button),
			files: [{ path: 'button.svelte', type: 'registry:ui', target: 'button/button.svelte' }]
		});
		const server = await startServer({ '/r/button.json': { body: missingContent } });
		try {
			const source = createRemoteRegistry(server.url);
			await expect(source.getItem('button')).rejects.toThrow(/has no content/);
		} finally {
			await server.close();
		}
	});
});
