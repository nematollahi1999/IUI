<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Pagination,
		PaginationEllipsis,
		PaginationItem,
		PaginationLink,
		PaginationList,
		PaginationNext,
		PaginationPrevious
	} from '#registry/components/pagination/index.ts';
</script>

<Pagination aria-label="Pagination" pageCount={10}>
	<PaginationList>
		{#snippet children({ items })}
			<PaginationItem>
				<PaginationPrevious aria-label="Previous page" />
			</PaginationItem>
			{#each items as item (item)}
				<PaginationItem>
					{#if typeof item === 'number'}
						<PaginationLink page={item} />
					{:else}
						<PaginationEllipsis />
					{/if}
				</PaginationItem>
			{/each}
			<PaginationItem>
				<PaginationNext aria-label="Next page" />
			</PaginationItem>
		{/snippet}
	</PaginationList>
</Pagination>
