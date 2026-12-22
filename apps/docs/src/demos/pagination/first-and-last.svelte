<script lang="ts">
	import {
		Pagination,
		PaginationFirst,
		PaginationItem,
		PaginationLast,
		PaginationLink,
		PaginationList,
		PaginationNext,
		PaginationPrevious
	} from '#registry/components/pagination/index.ts';
</script>

<Pagination aria-label="Results" pageCount={20} defaultPage={10}>
	<PaginationList>
		{#snippet children({ items })}
			<PaginationItem>
				<PaginationFirst aria-label="First page">First</PaginationFirst>
			</PaginationItem>
			<PaginationItem><PaginationPrevious aria-label="Previous page" /></PaginationItem>
			{#each items as item (item)}
				{#if typeof item === 'number'}
					<PaginationItem><PaginationLink page={item} /></PaginationItem>
				{/if}
			{/each}
			<PaginationItem><PaginationNext aria-label="Next page" /></PaginationItem>
			<PaginationItem><PaginationLast aria-label="Last page">Last</PaginationLast></PaginationItem>
		{/snippet}
	</PaginationList>
</Pagination>
