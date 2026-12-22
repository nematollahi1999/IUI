<script lang="ts">
	import { Card } from '#registry/components/card/index.ts';
	import { Badge } from '#registry/components/badge/index.ts';
	import { Button } from '#registry/components/button/index.ts';
</script>

<div class="d-w">
	<Card>
		<header>
			<h3>web-01</h3>
			<Badge variant="success">Online</Badge>
		</header>
		<p>Frankfurt, 4 vCPU, 8 GB memory. Last deploy 12 minutes ago.</p>
		<div class="d-row">
			<Button size="sm" variant="outline">Open logs</Button><Button size="sm" variant="ghost">
				Restart
			</Button>
		</div>
	</Card>
</div>
