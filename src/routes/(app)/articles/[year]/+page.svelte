<script>
  export let data;

  const formatter = new Intl.DateTimeFormat("es-ES", {
    dateStyle: "long",
  });
</script>

<svelte:head>
  <title>{data.year} - Libertad Bajo Palabra</title>
</svelte:head>

<main class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl mx-auto py-24 font-roboto">
  <h1>Noticias publicadas en el año {data.year}</h1>
  <div class="grid gap-9">
    {#each data.articles as article (article.id)}
      {@const date = new Date(article.xata.createdAt)}
      <article>
        <header class="mb-4.5">
          <h2 class="text-black text-3xl font-bold">
            <a href="/article/{article.id}">
              {article.title}
            </a>
          </h2>
          <time class="text-neutral-400 text-sm font-medium" datetime={date.toISOString()}>
            {formatter.format(date)}
          </time>
        </header>
        <img src={article.image?.url} alt="">
        <p class="font-lora whitespace-pre-wrap">{article.content}</p>
      </article>
    {/each}
  </div>
</main>