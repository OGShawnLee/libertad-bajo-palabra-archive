<script>
	import { formatter } from '$lib';

	export let data;
</script>

<svelte:head>
	<title>LBP Noticias</title>
</svelte:head>

<main class="grid gap-6">
	<h1 class="uppercase font-raleway text-black text-xl tracking-tight">Avenida Principal</h1>
	<div class="grid md:grid-cols-2 items-start gap-12">
		{#each data.articles as article (article.id)}
			{@const brief = article.content.slice(0, 256) + '...'}
			<article class="grid gap-6">
				<header class="grid gap-3">
					<h1 class="font-semibold text-black text-2xl">
						<a class="link-dark" href="/article/{article.id}">
							{article.title}
						</a>
					</h1>
					<time class="time" datetime={article.created_at.toISOString()}>
						Publicado el {formatter.format(article.created_at)}
					</time>
				</header>
				<p class="font-merri whitespace-pre-wrap text-neutral-700">
					{brief}
				</p>
			</article>
		{/each}
	</div>
</main>
