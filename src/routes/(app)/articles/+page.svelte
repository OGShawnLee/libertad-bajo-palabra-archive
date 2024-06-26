<script lang="ts">
  import { Article } from '$lib/components';

  export let data;
</script>

<svelte:head>
  <title>Avenida Principal - LBP Noticias</title>
</svelte:head>

<main class="grid gap-4">
  <header class="grid">
		<h2 class="uppercase font-roboto text-black text-xl tracking-tight">Avenida Principal</h2>
    <span class="text-sm">
      Mostrando {data.articles.length} articulos
    </span>
  </header>
  <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {#each data.articles as article (article.id)}
      <Article {article} />
    {/each}
  </div>
</main>
