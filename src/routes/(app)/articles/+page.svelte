<script lang="ts">
	import { formatter } from '$lib';

  export let data;
</script>

<main class="grid gap-4">
	
  <header class="grid">
		<h2 class="uppercase font-roboto text-black text-xl tracking-tight">Avenida Principal</h2>
    <span class="text-sm">
      Mostrando {data.articles.length} articulos
    </span>
  </header>
  <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {#each data.articles as article (article.id)}
      <article class="flex flex-col gap-4">
        <img class="rounded-t-xl" src={article.image_url} alt={article.image_description} />
        <div class="px-2 flex flex-col gap-2">
          <time class="text-sm" datetime={article.created_at.toISOString()}>
            Publicado el {formatter.format(article.created_at)}
          </time>
          <h3 class="font-bold text-black text-xl lg:text-2xl">
            <a class="link-dark" href="/article/{article.id}">
              {article.title}
            </a>
          </h3>
          <p class="whitespace-pre-wrap font-tinos text-neutral-800 md:text-lg">
            {article.content.slice(0, 256) + '...'}
          </p>
        </div>
      </article>
    {/each}
  </div>
</main>

<style>
  img {
    aspect-ratio: 16 / 10;
  }
</style>