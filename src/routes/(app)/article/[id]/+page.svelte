<script>
	export let data;

	const formatter = new Intl.DateTimeFormat("es-MX", {
		dateStyle: "long",
		timeZone: "America/Mexico_City"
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
	{#if data.article.image_url}
		<figure class="mb-4.5 grid gap-1.25">
			<img
				class="w-full aspect-ratio-auto object-cover object-center rounded-0.75"
				src={data.article.image_url}
				alt={data.article.image_url}
			/>
			<figcaption class="text-sm">
				<span class="text-neutral-500 font-medium">
					{data.article.image_description}
				</span>
				<span class="uppercase text-neutral-400" aria-hidden>
					{data.article.image_source}
				</span>
			</figcaption>
		</figure>
	{/if}
	<p class="text-lg font-lora whitespace-pre-wrap">{data.article.content}</p>
</main>
