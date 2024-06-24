<script>
	import { Article } from '$lib/components';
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

<main class="grid gap-8">
	<div class="grid">
		<h1 class="mb-4 uppercase font-roboto text-black text-3xl tracking-tight">Busqueda</h1>
		<p class="mb-2 text-lg">
			Encuentre las noticias que necesite de entre los miles de articulos que tenemos en nuestra
			base de datos.
		</p>
		<form class="group flex" action="/search" method="get">
			<div
				class="relative group w-full h-12 gap-3 border-2 border-r-0 border-neutral-200 focus-within:(border-blue-600 border-r-neutral-200)"
			>
				<label class="sr-only" for="term">Termino de busqueda</label>
				<div
					class="absolute h-full pl-3 pr-1 pointer-events-none hidden sm:grid place-content-center"
				>
					<Search class="text-neutral-400" />
				</div>
				<input
					class="w-full h-full pl-3 bg-transparent outline-none text-black placeholder-text-neutral-400 sm:pl-12"
					id="term"
					type="text"
					name="term"
					placeholder="Busque por titulo o por contenido"
					value={data.term}
				/>
			</div>
			<button
				class="size-12 grid place-content-center bg-transparent outline-none border-2 border-neutral-200 group-focus-within:border-l-blue-600 focus:(bg-blue-600 border-blue-600 text-white) hover:(opacity-75) sm:hidden"
				aria-label="Realice su busqueda"
				type="submit"
			>
				<Search />
			</button>
			<button
				class="h-12 px-8 hidden bg-transparent outline-none border-2 border-neutral-200 group-focus-within:border-l-blue-600 focus:(bg-blue-600 border-blue-600 text-white) sm:(grid place-content-center) hover:text-blue-600"
			>
				Continuar
			</button>
		</form>
	</div>
	{#if data.term !== ''}
		<section class="grid gap-4">
			<header class="grid">
				<h2 class="uppercase font-roboto text-black text-xl tracking-tight">Resultados</h2>
				<span class="text-sm">
					{#if data.articles.length === 0}
						No se encontraron resultados para <b class="text-black">{data.term}</b>
					{:else}
						Mostrando {data.articles.length} resultados para <b class="text-black">{data.term}</b>
					{/if}
				</span>
			</header>
			<div class="article-collection">
				{#each data.articles as article (article.id)}
					<Article {article} />
				{/each}
			</div>
		</section>
	{/if}
</main>
