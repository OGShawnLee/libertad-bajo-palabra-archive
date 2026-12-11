<script lang="ts">
	import { Article } from "$lib/components";
	import { Search } from "lucide-svelte";

	export let data;
	
	function plural(amount: number, singular: string, plural: string) {
		return amount === 1 ? singular : plural;
	}
</script>

<svelte:head>
	{#if data.count}
		<title
			>{plural(data.count, "Resultado", "Resultados")} de busqueda para "{data.term}" - LBP Noticias</title
		>
	{:else}
		<title>Busqueda - LBP Noticias</title>
	{/if}
</svelte:head>

<main class="grid gap-12">
	<div class="grid gap-9">
		<header class="grid gap-3">
			<h1 class="uppercase text-black text-4xl font-medium tracking-widest">Busqueda</h1>
			<span class="">
				Encuentre las noticias que necesite de entre los miles de articulos que tenemos en nuestra
				base de datos.
			</span>
		</header>
		<form class="group flex" action="/search">
			<div
				class="relative group w-full h-14 flex items-center gap-3 rounded-0.75 rounded-r-0 border-2 border-r-0 border-neutral-300 focus-within:(border-blue-600 border-r-neutral-300)"
			>
				<div class="hidden sm:grid absolute pointer-events-none h-full pl-3 pr-1 grid-center">
					<Search class="text-neutral-300" size={20} />
				</div>
				<input
					class="w-full h-full pl-4 sm:pl-12 bg-transparent outline-none placeholder-neutral-300"
					type="text"
					name="term"
					placeholder="Busque por titulo o por contenido"
					value={data.term}
				/>
			</div>
			<button
				class="sm:hidden button button--text size-14 grid-center bg-transparent rounded-0.75 rounded-l-0 border-2 border-neutral-300 group-focus-within:border-l-blue-600 focus:(bg-blue-600 border-blue-600 text-white)"
				aria-label="Realice su busqueda"
				type="submit"
			>
				<Search />
			</button>
			<button
				class="hidden sm:grid button button--text button--rectangle grid-center bg-transparent rounded-0.75 rounded-l-0 border-2 border-neutral-300 group-focus-within:border-l-blue-600 focus:(bg-blue-600 border-blue-600 text-white)"
				aria-label="Realice su busqueda"
				type="submit"
			>
				Continuar
			</button>
		</form>
	</div>
	{#if data.count}
		<section class="grid gap-4.5">
			<h2>
				{plural(data.count, "Resultado", "Resultados")} para
				<strong> {data.term} </strong> ({data.count})
			</h2>
			<div class="grid gap-9">
				{#each data.articles as article (article.id)}
					<Article variant="search" article={article} />	
				{/each}
			</div>
		</section>
	{/if}
</main>
