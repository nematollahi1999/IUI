<script lang="ts">
	import { Icon, icons, type IconName } from '#registry/components/icon/index.ts';

	const names = Object.keys(icons) as IconName[];
</script>

<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:18px 8px">
	{#each names as n (n)}<div style="display:flex;flex-direction:column;align-items:center;gap:6px">
			<Icon name={n} style="width:20px;height:20px" /><span
				style="color:var(--color-text-muted);font-size:12px;line-height:16px"
			>
				{n}
			</span>
		</div>{/each}
</div>
