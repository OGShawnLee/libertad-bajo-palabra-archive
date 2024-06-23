<script>
	import { formatter } from '$lib';

  export let data;
</script>

<svelte:head>
  <title>{data.article.title} - LBP Noticias</title>
</svelte:head>

<main class="grid gap-6 sm:max-w-2xl mx-auto">
  <header class="px-4 grid gap-3">
    <h1 class="font-bold text-black text-4xl">
      {data.article.title}
    </h1>
    <time class="text-sm font-jetbrains" datetime={data.article.created_at.toISOString()}>
      Publicado el {formatter.format(data.article.created_at)}
    </time>
  </header>
  <figure class="grid gap-3">
    <img
      class="w-full aspect-ratio-auto object-cover object-center rounded-md shadow-md"
      src={data.article.image_url}
      alt={data.article.image_url}
    />
    <figcaption class="px-4 text-xs font-merri">
      <span>
        {data.article.image_description}
      </span>
      <span class="uppercase" aria-hidden>
        {data.article.image_src}
      </span>
    </figcaption>
  </figure>
  <p class="px-4 font-merri whitespace-pre-wrap text-neutral-700">
    {data.article.content}
  </p>
</main>