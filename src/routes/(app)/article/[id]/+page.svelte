<script>
	export let data;

	const formatter = new Intl.DateTimeFormat('es-MX', {
		dateStyle: 'long',
		timeZone: 'America/Mexico_City'
	});
</script>

<svelte:head>
	<title>{data.article.title} - LBP Noticias</title>
</svelte:head>

<main>
  <header class="mb-4.5">
    <h1 class="mb-1.25 text-black text-4xl font-bold font-lato">
      {data.article.title}
    </h1>
    <time class="text-neutral-600 font-medium" datetime={data.article.created_at.toISOString()}>
      Publicado el {formatter.format(data.article.created_at)}
    </time>
  </header>
  <p class="text-lg font-lora whitespace-pre-wrap">{data.article.content}</p>
</main>
