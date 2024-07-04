<script lang="ts">
	import { Article, ArticleSection, H2 } from '$lib/components';

	export let data;
</script>

<svelte:head>
	<title>Avenida Principal - LBP Noticias</title>
</svelte:head>

<main class="grid gap-10">
	{#if data.articles.length > 5}
		<ArticleSection as="h1" articles={data.articles}>
			Avenida Principal
		</ArticleSection>
		<section class="grid gap-5">
      <header>
        <H2>Mas en Avenida Principal</H2>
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
        <H2>Mas en Avenida Principal</H2>
        <span>Mostrando {data.articles.length} articulos</span>
      </header>
			<div class="article-collection">
				{#each data.articles as article (article.id)}
					<Article variant="medium" {article} />
				{/each}
			</div>
		</section>
	{/if}

	<!-- <h1 class="uppercase font-roboto font-bold text-top-light text-3xl">
    {data.category}
  </h1> -->
</main>

<!-- <main class="grid gap-4">
  <header class="grid">
		<h1 class="uppercase font-roboto text-black text-xl tracking-tight">{data.category}</h1>
    <span class="text-sm">
      Mostrando {data.articles.length} noticias sobre {data.category.toLowerCase()}
    </span>
  </header>
  <div class="article-collection">
    {#each data.articles as article (article.id)}
      <Article {article} />
    {/each}
  </div>
</main> -->
