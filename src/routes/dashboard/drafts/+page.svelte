<script>
	export let data;

	const formatter = new Intl.DateTimeFormat("es-MX", {
		dateStyle: "long",
		timeZone: "America/Mexico_City"
	});
</script>

<svelte:head>
	<title>Borradores - Dashboard | LBP Noticias</title>
</svelte:head>

<main class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl mx-auto py-24">
	<h1>Borradores</h1>
	<div class="grid gap-9">
		{#each data.drafts as article (article.id)}
			<article>
				<header class="mb-4.5">
					<h2 class="text-black text-3xl font-bold font-lato">
						{article.title}
					</h2>
					<time
						class="text-neutral-600 text-sm font-medium"
						datetime={article.created_at.toISOString()}
					>
						Guardado el {formatter.format(article.created_at)}
					</time>
				</header>
				{#if article.image_url}
					<figure class="mb-4.5 grid gap-1.25">
						<img
							class="w-full aspect-ratio-auto object-cover object-center rounded-0.75"
							src={article.image_url}
							alt={article.image_url}
						/>
						<figcaption class="text-sm">
							<span class="text-neutral-500 font-medium">
								{article.image_description}
							</span>
							<span class="uppercase text-neutral-400" aria-hidden>
								{article.image_source}
							</span>
						</figcaption>
					</figure>
				{/if}
				<p class="font-lora whitespace-pre-wrap">{article.content}</p>
			</article>
		{/each}
	</div>
</main>
