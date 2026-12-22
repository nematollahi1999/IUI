<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { CheckIcon, MessageSquareIcon } from '@lucide/svelte';
	import {
		Toolbar,
		ToolbarButton,
		ToolbarLink,
		ToolbarSeparator
	} from '#registry/components/toolbar/index.ts';
	import { useLog } from '../log';

	const log = useLog();

	function follow(event: MouseEvent & { currentTarget: HTMLAnchorElement }) {
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
			return;
		}
		event.preventDefault();
		log(`Opened ${event.currentTarget.textContent}`);
	}
</script>

<Toolbar aria-label="Pull request">
	<ToolbarButton aria-label="Approve" onclick={() => log('Approved')}>
		<CheckIcon aria-hidden="true" />
	</ToolbarButton>
	<ToolbarButton aria-label="Comment" onclick={() => log('Comment')}>
		<MessageSquareIcon aria-hidden="true" />
	</ToolbarButton>
	<ToolbarSeparator />
	<ToolbarLink href="#files" onclick={follow}>Files Changed</ToolbarLink>
	<ToolbarLink href="#checks" onclick={follow}>Checks</ToolbarLink>
</Toolbar>
