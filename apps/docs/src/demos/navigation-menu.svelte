<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		NavigationMenu,
		NavigationMenuList,
		NavigationMenuItem,
		NavigationMenuTrigger,
		NavigationMenuContent,
		NavigationMenuLink,
		NavigationMenuViewport
	} from '#registry/components/navigation-menu/index.ts';
</script>

<NavigationMenu aria-label="Main">
	<NavigationMenuList>
		<NavigationMenuItem value="guides">
			<NavigationMenuTrigger>Guides</NavigationMenuTrigger>
			<NavigationMenuContent>
				<NavigationMenuLink href="/docs">Introduction</NavigationMenuLink>
			</NavigationMenuContent>
		</NavigationMenuItem>
	</NavigationMenuList>
	<NavigationMenuViewport />
</NavigationMenu>
