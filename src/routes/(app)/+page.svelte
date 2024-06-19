<script>
	import { Article } from "$lib/components";

	export let data;
</script>

<svelte:head>
	<title>LBP Noticias</title>
</svelte:head>

<main>
	<h1 class="sr-only">LBP Noticias</h1>
	<section class="flex flex-col gap-3">
		<h2 class="uppercase text-black font-medium tracking-widest sm:text-xl">Avenida Principal</h2>
		<div class="flex flex-col gap-9 sm:(grid grid-cols-12 gap-3)">
			<div class="flex flex-col gap-9 sm:col-span-6">
				<Article variant="large" article={data.articles[0]} />
			</div>
			<div class="flex flex-col gap-6 sm:(col-span-3)">
				<Article variant="medium" article={data.articles[1]} />
				<Article variant="medium" article={data.articles[2]} />
			</div>
			<div class="flex flex-col gap-6 sm:(col-span-3 gap-3)">
				<Article variant="small" article={data.articles[3]} />
				<Article variant="small" article={data.articles[4]} />
				<Article variant="small" article={data.articles[5]} />
				<Article variant="small" article={data.articles[6]} />
				<Article variant="small" article={data.articles[7]} />
				<Article variant="small" article={data.articles[8]} />
			</div>
		</div>
	</section>
</main>
