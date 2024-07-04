<script lang="ts">
	import { Article, ArticleSection, H1, H2 } from '$lib/components';

	export let data;
</script>

<svelte:head>
	<title>{data.category} - LBP Noticias</title>
</svelte:head>

<main class="grid gap-10">
	{#if data.articles.length > 5}
		<ArticleSection as="h1" articles={data.articles}>
			{data.category}
		</ArticleSection>
		<section class="grid gap-5">
      <header>
        <H2>Mas en {data.category}</H2>
        <span>Mostrando {data.articles.length - 5} articulos</span>
      </header>
			<div class="article-collection">
				{#each data.articles.slice(5) as article (article.id)}
					<Article variant="medium" {article} />
				{/each}
			</div>
		</section>
	{:else}
		<section class="grid gap-5">
      <header>
        <H1>{data.category}</H1>
        <span>Mostrando {data.articles.length} articulos</span>
      </header>
			<div class="article-collection">
				{#each data.articles as article (article.id)}
					<Article variant="medium" {article} />
				{/each}
			</div>
		</section>
	{/if}
</main>
