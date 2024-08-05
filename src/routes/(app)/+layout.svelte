<script lang="ts">
	import { page } from "$app/stores";
	import { SiteHeader, SiteLogo } from "@layout";

	$: pathname = $page.url.pathname;

	type Link = { path: string; label: string };

	const links = {
		topics: [
			{ path: "/articles", label: "Avenida Principal" },
			{ path: "/opinions", label: "Opinion" },
			{ path: "/articles/politics", label: "Politica" },
			{ path: "/articles/crime", label: "Crimen" },
			{ path: "/articles/sports", label: "Deportes" },
			{ path: "/articles/culture", label: "Cultura" },
			{ path: "/articles/economy", label: "Economia" },
			{ path: "/articles/tech", label: "Tecnología" }
		] as Link[],
		regions: [
			{ path: "/articles/region/local", label: "Local" },
			{ path: "/articles/region/statal", label: "Estatal" },
			{ path: "/articles/region/national", label: "Nacional" },
			{ path: "/articles/region/international", label: "Internacional" }
		] as Link[]
	};

	function getActiveState(pathname: string, path: string) {
		return pathname.endsWith(path);
	}
</script>

<SiteHeader>
	<div class="site-header-link-group">
		{#each links.topics as { path, label }}
			{@const isCurrent = getActiveState(pathname, path)}
			<a
				class="site-header-link"
				class:text-accent-light={isCurrent}
				class:dark:text-accent={isCurrent}
				href={path}
			>
				{label}
			</a>
		{/each}
	</div>
	<div class="site-header-link-group">
		{#each links.regions as { path, label }}
			{@const isCurrent = getActiveState(pathname, path)}
			<a
				class="site-header-link"
				class:text-accent-light={isCurrent}
				class:dark:text-accent={isCurrent}
				href={path}
			>
				{label}
			</a>
		{/each}
	</div>
</SiteHeader>

<div class="wrapper-body pt-35 pb-14">
	<slot />
</div>

<footer class="py-4 border-t border-button-light dark:border-button">
	<div class="wrapper">
		<div class="grid gap-8">
			<SiteLogo variant="main" />
			<div>
				<span class="flex items-center gap-1 text-xs text-lesser">
					<span> Developed with </span>
					<i class="bx bxs-heart text-rose-600 dark:text-rose-400 text-lg animate-pulse"></i>
					<span>
						by <a
							href="https://github.com/OGShawnLee"
							class="link text-common-light dark:text-common font-medium">OGShawnLee</a
						>
					</span>
				</span>
			</div>
		</div>
	</div>
</footer>
