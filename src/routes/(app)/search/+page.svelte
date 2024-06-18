<script>
	export let data;

	const formatter = new Intl.DateTimeFormat('es-MX', {
		dateStyle: 'long',
		timeZone: 'America/Mexico_City'
	});
</script>

<svelte:head>
	<title>Resultados de busqueda para "{data.term}" LBP Noticias </title>
</svelte:head>

<main>
  <h1>{data.count} {data.count > 1 ? "Resultados" : "Resultado"} de busqueda para <em>{data.term}</em></h1>
	<div class="grid gap-9">
		{#each data.articles as article (article.id)}
			<article>
				<header class="mb-4.5">
					<h2 class="text-black text-3xl font-bold font-lato">
						<a href="/article/{article.id}">
							{article.title}
						</a>
					</h2>
					<time
						class="text-neutral-600 text-sm font-medium"
						datetime={article.created_at.toISOString()}
					>
						Publicado el {formatter.format(article.created_at)}
					</time>
				</header>
				<p class="font-lora whitespace-pre-wrap">{article.content}</p>
			</article>
		{/each}
	</div>
</main>
