<script lang="ts">
	import { Table } from '#registry/components/table/index.ts';
	import { Badge } from '#registry/components/badge/index.ts';

	const rows = [
		{ name: 'web-01', region: 'Frankfurt', status: 'Online', v: 'success', req: '12,480' },
		{ name: 'web-02', region: 'Helsinki', status: 'Online', v: 'success', req: '9,310' },
		{ name: 'worker-01', region: 'Frankfurt', status: 'Degraded', v: 'warning', req: '2,204' },
		{ name: 'db-01', region: 'Tehran', status: 'Offline', v: 'danger', req: '0' }
	] as const;
</script>

<Table>
	<thead>
		<tr><th>Server</th><th>Region</th><th>Status</th><th data-numeric>Requests</th></tr>
	</thead>
	<tbody>
		{#each rows as r (r.name)}
			<tr>
				<td style="font-weight:500">{r.name}</td><td>{r.region}</td><td>
					<Badge variant={r.v}>{r.status}</Badge>
				</td><td data-numeric>{r.req}</td>
			</tr>
		{/each}
	</tbody>
</Table>
