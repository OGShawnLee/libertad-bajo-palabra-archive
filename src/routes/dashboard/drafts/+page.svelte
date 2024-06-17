<script>
	export let data;

	const formatter = new Intl.DateTimeFormat('es-ES', {
		dateStyle: 'long'
	});
</script>

<svelte:head>
	<title>Dashboard Borradores - Libertad Bajo Palabra</title>
</svelte:head>

<header class="sticky inset-x-0 top-0 z-10 h-24 bg-white/80 backdrop-filter backdrop-blur-sm border-b-3 border-neutral-200">
	<div class="px-8 h-full flex items-center">
		<h1 class="uppercase font-bold text-2xl text-black">Borradores</h1>
	</div>
</header>
<div class="px-8 py-6 grid gap-9">
	{#each data.drafts as article (article.id)}
		{@const date = new Date(article.xata.createdAt)}
		<article>
			<header class="mb-4.5">
				<h2 class="text-black text-3xl font-bold">
					<a href="/dashboard/draft/{article.id}">
						{article.title}
					</a>
				</h2>
				<time class="text-neutral-400 text-sm font-medium" datetime={date.toISOString()}>
					Guardado el {formatter.format(date)}
				</time>
			</header>
			<img src={article.image?.url} alt="" />
			<p class="font-lora whitespace-pre-wrap">{article.content}</p>
		</article>
	{/each}
</div>
