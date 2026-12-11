<script lang="ts">
	// import { toggleMode } from "mode-watcher"
	import { SiteHeadingLink as Link, SiteLogo, SiteRoundedBars, ThemeToggle } from "$lib/components";
	import { Plus, Search } from "lucide-svelte";
	import { page } from "$app/stores";
</script>

<header class="fixed-header">
	<div class="wrapper">
		<div class="h-14 flex items-center justify-between">
			<div class="flex items-center gap-9">
				<SiteLogo title="Noticias" />
				<a class="hidden sm:block link" href="/">Inicio</a>
			</div>
			<div class="flex items-center gap-3">
				{#if $page.url.pathname != "/search"}
					<a class="link" href="/search">
						<Search size={20} strokeWidth={2.4} />
					</a>
				{/if}
				<a class="link" href="/dashboard/article/create">
					<Plus />
				</a>
				<ThemeToggle />
			</div>
		</div>
		<div class="h-14 flex items-center overflow-x-auto">
			<nav class="w-full flex items-center justify-between gap-12">
				<div class="flex gap-9">
					<Link href="/articles" title="Avenida Principal" />
					<Link href="/" title="Opinión" disabled />
					<Link href="/articles/politics" title="Politica" />
					<Link href="/articles/crime" title="Crimen" />
					<Link href="/articles/sports" title="Deportes" />
					<Link href="/articles/culture" title="Cultura" />
					<Link href="/articles/economy" title="Economía" />
					<Link href="/articles/technology" title="Tecnología" />
				</div>
				<div class="sm:hidden" role="separator"> | </div>
				<div class="flex gap-6">
					<Link href="/articles/local" title="Local" />
					<Link href="/articles/statal" title="Estatal" />
					<Link href="/articles/national" title="Nacional" />
					<Link href="/articles/international" title="Internacional" />
				</div>
			</nav>
		</div>
	</div>
</header>

<!-- COOL-ROUNDED-BARS -->
 <SiteRoundedBars top="top-28" />

<!-- Spacing is determined by taking the height of the fixed header and adding 14 -->
<!-- The height of each fixed header container is 14 -->
<!-- For the bottom spacing we the height of a header container (14) -->
<!-- 14 + 14 + 14 = 42 -->
 
<div class="wrapper pt-42 pb-14">
  <slot />
</div>