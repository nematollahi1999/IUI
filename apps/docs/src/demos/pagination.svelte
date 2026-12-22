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
	import { Icon } from '#registry/components/icon/index.ts';
</script>

<Pagination aria-label="Pages" pageCount={10} defaultPage={3}>
	<PaginationList>
		{#snippet children(state)}<PaginationItem>
				<PaginationPrevious aria-label="Previous">
					<Icon name="chevron-left" mirror />
				</PaginationPrevious>
			</PaginationItem>{#each state.items as item (item)}<PaginationItem>
					{#if typeof item === 'number'}<PaginationLink page={item} />{:else}<PaginationEllipsis
						/>{/if}
				</PaginationItem>{/each}<PaginationItem>
				<PaginationNext aria-label="Next"><Icon name="chevron-right" mirror /></PaginationNext>
			</PaginationItem>{/snippet}
	</PaginationList>
</Pagination>
