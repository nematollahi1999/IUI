<script lang="ts">
	import { Badge } from '#registry/components/badge/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';
</script>

<div class="d-row">
	<Badge>Draft</Badge>
	<Badge variant="outline">v1.4.0</Badge>
	<Badge variant="neutral">Pro</Badge>
	<Badge variant="success">Online</Badge>
	<Badge variant="danger">Failed</Badge>
	<Badge variant="info">Beta</Badge>
	<Badge variant="warning">Expiring</Badge>
</div>
<div class="d-row" style="margin-top:12px">
	<Badge><Icon name="spinner" />Queued</Badge>
	<Badge variant="success"><Icon name="check" />Deployed</Badge>
	<Badge variant="danger"><Icon name="x" />Rejected</Badge>
	<Badge variant="info">Syncing<Icon name="spinner" /></Badge>
	<Badge variant="neutral" iconOnly aria-label="Loading"><Icon name="spinner" /></Badge>
</div>
<div class="d-row" style="margin-top:12px">
	<Badge size="sm">Small</Badge>
	<Badge size="md">Medium</Badge>
	<Badge size="lg">Large</Badge>
	<Badge size="xl">Extra large</Badge>
</div>
