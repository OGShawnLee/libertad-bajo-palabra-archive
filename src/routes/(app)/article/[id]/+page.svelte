<script>
  export let data;

  const date = new Date(data.article.xata.createdAt);
  const formatter = new Intl.DateTimeFormat("es-ES", {
    dateStyle: "long",
  });
</script>

<svelte:head>
  <title>{data.article.title} - Libertad Bajo Palabra</title>
</svelte:head>

<main class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl mx-auto my-24 font-roboto">
  <header class="mb-4.5">
    <h1 class="text-black text-4xl font-bold">
      {data.article.title}
    </h1>
    <time class="text-neutral-400" datetime={date.toISOString()}>
      Publicado el {formatter.format(date)}
    </time>
  </header>
  <img src={data.article.image?.url} alt="">
  <p class="text-lg font-lora whitespace-pre-wrap">{data.article.content}</p>
</main>