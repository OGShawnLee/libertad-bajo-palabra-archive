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
  <h1>
		{#if data.term}
			{data.count} {data.count > 1 ? "Resultados" : "Resultado"} de busqueda para <em>{data.term}</em>
		{:else} 
			Busqueda
		{/if}
	</h1>
	
	<form class="sm:hidden my-4.5 flex items-center gap-3" method="get">
		<label for="term" class="sr-only">Termino de busqueda</label>
		<input 
			class="h-10 w-full px-3 bg-transparent outline-none rounded-0.75 border-2 border-neutral-400 text-neutral-900 placeholder-neutral-400 focus:(border-0 ring-2 ring-neutral-600)" 
			type="text" 
			id="term" 
			name="term" 
			placeholder="Busqueda..." 
			value={data.term}
		>
		<button class="button button--rectangle button--text button--main" type="submit">Buscar</button>
	</form>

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
