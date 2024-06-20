<script>
	import Masonry from "svelte-bricks";
	import { Article } from "$lib/components";

	export let data;
</script>

<svelte:head>
	<title>Articulos - Dashboard | LBP Noticias</title>
</svelte:head>

<main class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl mx-auto py-24">
	<h1 class="mb-3 uppercase text-black font-medium tracking-widest sm:text-xl">Articulos</h1>
	<Masonry items={data.articles} minColWidth={250} maxColWidth={600} gap={12} let:item={article}>
		<Article {article} variant="card" />
	</Masonry>
</main>
