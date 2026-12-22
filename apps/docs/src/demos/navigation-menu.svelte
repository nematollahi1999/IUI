<script lang="ts">
	import {
		NavigationMenu,
		NavigationMenuContent,
		NavigationMenuItem,
		NavigationMenuLink,
		NavigationMenuList,
		NavigationMenuTrigger,
		NavigationMenuViewport
	} from '#registry/components/navigation-menu/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';
</script>

<NavigationMenu aria-label="Main">
	<NavigationMenuList>
		<NavigationMenuItem value="product">
			<NavigationMenuTrigger>
				Product<Icon name="chevron-down" />
			</NavigationMenuTrigger><NavigationMenuContent>
				<ul>
					{#each [['Servers', 'Run apps close to users'], ['Databases', 'Managed Postgres'], ['Storage', 'Files and backups']] as [t, s] (t)}<li>
							<NavigationMenuLink href="#"><span>{t}</span><span>{s}</span></NavigationMenuLink>
						</li>{/each}
				</ul>
			</NavigationMenuContent>
		</NavigationMenuItem><NavigationMenuItem>
			<NavigationMenuLink href="#">Pricing</NavigationMenuLink>
		</NavigationMenuItem><NavigationMenuItem>
			<NavigationMenuLink href="#">Docs</NavigationMenuLink>
		</NavigationMenuItem>
	</NavigationMenuList><NavigationMenuViewport sideOffset={8} />
</NavigationMenu>
