<script lang="ts">
	import { SiteLogo } from "$lib/components";
	import { Plus, Search } from "lucide-svelte";
	import { page } from "$app/stores";
</script>

<header class="fixed-header">
	<div class="wrapper">
		<div class="h-14 flex items-center justify-between">
			<div class="flex items-center gap-9">
				<SiteLogo title="Noticias" />
				<a class="link" href="/">Inicio</a>
			</div>
			<div class="flex items-center gap-3">
				{#if $page.url.pathname != "/search"}
					<a class="hover:text-blue-500" href="/search">
						<Search size={20} strokeWidth={2.4} />
					</a>
				{/if}
				<a class="hover:text-blue-500" href="/dashboard/article/create">
					<Plus />
				</a>
			</div>
		</div>
		<div class="h-14 flex items-center overflow-x-auto">
			<nav class="w-full flex items-center justify-between gap-12 text-neutral-500">
				<div class="flex gap-9">
					<a class="link min-w-max" href="/articles"> Avenida Principal </a>
					<a class="link" href="/"> Opinión </a>
					<a class="link" href="/articles/politics"> Política </a>
					<a class="link" href="/articles/crime"> Crimen </a>
					<a class="link" href="/articles/sports"> Deportes </a>
					<a class="link" href="/articles/culture"> Cultura </a>
					<a class="link" href="/articles/economy"> Economía </a>
					<a class="link" href="/articles/technology"> Tecnología </a>
				</div>
				<div class="sm:hidden" role="separator"> | </div>
				<div class="flex gap-6">
					<a class="link" href="/articles/local"> Local </a>
					<a class="link" href="/articles/statal"> Estatal </a>
					<a class="link" href="/articles/national"> Nacional </a>
					<a class="link" href="/articles/international"> Internacional </a>
				</div>
			</nav>
		</div>
	</div>
</header>

<!-- Spacing is determined by taking the height of the fixed header and adding 14 -->
<!-- The height of each fixed header container is 14 -->
<!-- For the bottom spacing we the height of a header container (14) -->
<!-- 14 + 14 + 14 = 42 -->
 
<div class="wrapper pt-42 pb-14">
  <slot />
</div>