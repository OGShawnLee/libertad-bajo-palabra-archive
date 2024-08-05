<script lang="ts">
	import { page } from "$app/stores";
	import { SiteHeader, SiteLogo } from "@layout";

	$: pathname = $page.url.pathname;

	type Link = { path: string; label: string };

	const links: Link[] = [
		{ path: "/articles", label: "Avenida Principal" },
		{ path: "/opinions", label: "Opinion" },
		{ path: "/articles/politics", label: "Politica" },
		{ path: "/articles/crime", label: "Crimen" },
		{ path: "/articles/sports", label: "Deportes" },
		{ path: "/articles/culture", label: "Cultura" },
		{ path: "/articles/economy", label: "Economia" },
		{ path: "/articles/tech", label: "Tecnología" }
	];

	function getActiveState(pathname: string, path: string) {
		return pathname.endsWith(path);
	}
</script>

<SiteHeader>
	<div class="site-header-link-group">
		{#each links as { path, label }}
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
		<a class="site-header-link" href="/articles">Local</a>
		<a class="site-header-link" href="/articles">Estatal</a>
		<a class="site-header-link" href="/articles">Nacional</a>
		<a class="site-header-link" href="/articles">Internacional</a>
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
