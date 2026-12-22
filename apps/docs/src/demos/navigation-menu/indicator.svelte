<script lang="ts">
	import {
		NavigationMenu,
		NavigationMenuContent,
		NavigationMenuIndicator,
		NavigationMenuItem,
		NavigationMenuLink,
		NavigationMenuList,
		NavigationMenuTrigger,
		NavigationMenuViewport
	} from '#registry/components/navigation-menu/index.ts';
</script>

<NavigationMenu aria-label="Main">
	<NavigationMenuList>
		<NavigationMenuItem value="guides">
			<NavigationMenuTrigger>Guides</NavigationMenuTrigger>
			<NavigationMenuContent>
				<NavigationMenuLink href="#introduction">Introduction</NavigationMenuLink>
			</NavigationMenuContent>
		</NavigationMenuItem>
		<NavigationMenuItem>
			<NavigationMenuLink href="#pricing" current>Pricing</NavigationMenuLink>
		</NavigationMenuItem>
	</NavigationMenuList>
	<NavigationMenuIndicator />
	<NavigationMenuViewport />
</NavigationMenu>
