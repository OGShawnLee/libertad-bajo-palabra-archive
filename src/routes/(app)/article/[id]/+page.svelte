<script lang="ts">
	import { Article } from '$lib/components';
	import { formatter } from '$lib';
	import { GEOReachLabel, TopicLabel } from '$lib/schema';

	export let data;

	const reach = GEOReachLabel[data.article.geographic_reach];
</script>

<svelte:head>
	<title>{data.article.title} - LBP Noticias</title>
</svelte:head>

<main class="grid gap-12">
	<article class="grid gap-6 sm:max-w-2xl mx-auto">
		<header class="px-4 grid gap-5">
			<h1 class="font-bold text-black text-4xl">
				{data.article.title}
			</h1>
			<div class="flex items-start flex-col gap-2.5">
				<div class="flex flex-wrap gap-x-3 gap-y-0">
					<time class="time" datetime={data.article.created_at.toISOString()}>
						Publicado el {formatter.format(data.article.created_at)}
					</time>
					{#if data.article.updated_at}
						<time class="time" datetime={data.article.updated_at.toISOString()}>
							Actualizado el {formatter.format(data.article.updated_at)}
						</time>
					{/if}
				</div>
				<div class="flex items-center gap-1.25">
					<a class="tag-link-blue" href="/articles/{data.article.geographic_reach.toLowerCase()}">
						{reach}
					</a>
					{#each data.article.topics as topic (topic)}
						<a class="tag-link-indigo" href="/articles/{topic.toLowerCase()}">
							{TopicLabel[topic]}
						</a>
					{/each}
				</div>
			</div>
		</header>
		<figure class="relative grid gap-3">
			<a
				class="absolute bottom-full right-0 button-link-orange grid place-content-center"
				href="/dashboard/article/edit/{data.article.id}"
				aria-label="Editar Articulo"
				title="Editar Articulo"
			>
				Editar Articulo
			</a>
			<img
				class="w-full aspect-ratio-auto object-cover object-center"
				src={data.article.image_url}
				alt={data.article.image_url}
			/>
			<figcaption class="px-4 font-tinos text-sm">
				<span>
					{data.article.image_description}
				</span>
				<span class="uppercase" aria-hidden>
					{data.article.image_src}
				</span>
			</figcaption>
		</figure>
		<p class="px-4 whitespace-pre-wrap font-tinos sm:text-lg text-neutral-800">
			{data.article.content}
		</p>
	</article>
	{#if data.related.length > 0}
		<section class="grid gap-6">
			<header>
				<h2 class="uppercase font-medium text-black text-lg">
					Más en 
					<a class="link text-blue-900" href="/articles/{data.article.geographic_reach.toLowerCase()}">
						{reach}es
					</a>
				</h2>
			</header>
			<div class="article-collection">
				{#each data.related as article (article.id)}
					<Article {article} />
				{/each}
			</div>
		</section>
	{/if}
</main>
