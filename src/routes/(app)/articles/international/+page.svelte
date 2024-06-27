<script lang="ts">
  import { Article } from '$lib/components';

  export let data;
</script>

<svelte:head>
  <title>Internacionales - LBP Noticias</title>
</svelte:head>

<main class="grid gap-4">
  <header class="grid">
		<h1 class="uppercase font-roboto text-black text-xl tracking-tight">Noticias Internacionales</h1>
    <span class="text-sm">
      Mostrando {data.articles.length} noticias internacionales
    </span>
  </header>
  <div class="article-collection">
    {#each data.articles as article (article.id)}
      <Article {article} />
    {/each}
  </div>
</main>
