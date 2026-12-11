<script lang="ts">
  import { Article, H1 } from '$lib/components';

  export let data;
</script>

<svelte:head>
  <title>Nacionales - LBP Noticias</title>
</svelte:head>

<main class="grid gap-4">
  <header class="grid">
		<H1>Nacionales</H1>
    <span class="text-sm">
      Mostrando {data.articles.length} noticias nacionales
    </span>
  </header>
  <div class="article-collection">
    {#each data.articles as article (article.id)}
      <Article variant="medium" {article} />
    {/each}
  </div>
</main>
