<script lang="ts">
	import SiteLogo from "$lib/components/site-logo.svelte";
	import { CirclePlus, Search } from "lucide-svelte";
	import { page } from "$app/stores";
</script>

<header
	class="fixed inset-x-0 top-0 z-10 h-16 bg-white/90 backdrop-filter backdrop-blur-sm shadow-md"
>
	<div
		class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl h-full mx-auto flex items-center justify-between"
	>
		<SiteLogo variant="main" />
		<div class="flex items-center gap-3">
			{#if $page.url.pathname != "/search"}
				<form class="hidden sm:flex items-center gap-1.25" action="/search" method="get">
					<label class="sr-only" for="term">Termino de busqueda</label>
					<input class="textarea h-9" type="text" id="term" name="term" placeholder="Busqueda..." />
					<button class="button button--square button--main" type="submit">
						<Search />
					</button>
				</form>
				<a
					class="sm:hidden button button--square button--main"
					aria-label="Busque noticias"
					href="/search"
				>
					<Search />
				</a>
			{/if}
			<a
				class="button button--square button--main"
				aria-label="Crear nueva noticia"
				title="Crear nueva noticia"
				href="/dashboard/article/create"
			>
				<CirclePlus />
			</a>
		</div>
	</div>
</header>
