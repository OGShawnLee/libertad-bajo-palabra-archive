<script>
	import { Article, H1, H2 } from '$lib/components';
	import { Search } from 'lucide-svelte';

	export let data;
</script>

<svelte:head>
	{#if data.term !== ''}
		<title>Resultados para "{data.term}" - LBP Noticias</title>
	{:else}
		<title>Busqueda - LBP Noticias</title>
	{/if}
</svelte:head>

<main class="grid gap-10">
	<section class="grid gap-5">
		<H1>Busqueda</H1>
		<p class="text-lg">
			Encuentre las noticias que necesite de entre los miles de articulos que tenemos en nuestra
			base de datos.
		</p>
		<form class="flex items-center gap-2" method="get">
			<div
				class="relative h-12 w-full bg-button-bg-color-light dark:bg-button-bg-color border-2 border-transparent rounded-md overflow-hidden focus-within:(border-top-light dark:border-top)"
			>
				<div
					class="absolute top-1/2 transform -translate-y-1/2 size-10 grid place-content-center pointer-events-none"
				>
					<Search class="text-top-light dark:text-top" />
				</div>
				<input
					class="h-full w-full pl-10.75 pr-4 bg-transparent outline-none text-top-light dark:text-top placeholder-text-muted"
					type="text"
					name="term"
					placeholder="Busque por titulo o por contenido"
				/>
			</div>
			<button class="button-main <sm:(px-0 min-w-12 h-12 grid place-content-center)" type="submit">
				<span class="hidden sm:inline"> Buscar </span>
				<Search class="sm:hidden" />
			</button>
		</form>
	</section>
	{#if data.term !== ''}
		<section class="grid gap-5">
			<header>
				<H2>Resultados</H2>
				{#if data.articles.length > 0}
					<p>Mostrando <b>{data.articles.length}</b> resultados para <b>{data.term}</b></p>
				{:else}
					<p>No se encontraron resultados para <b>{data.term}</b></p>
				{/if}
			</header>
			<div class="article-collection">
				{#each data.articles as article (article.id)}
					<Article variant="medium" {article} />
				{/each}
			</div>
		</section>
	{/if}
</main>
