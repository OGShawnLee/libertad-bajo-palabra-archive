<script lang="ts">
	import { Article, ArticleColumn, H2, Tag, Time } from '$lib/components';
	// import { formatter } from '$lib';
	import { GEOReachLabel, TopicLabel } from '$lib/schema';
	import { CalendarPlus, CalendarCog, Cog } from 'lucide-svelte';

	export let data;

	const reach = GEOReachLabel[data.article.geographic_reach];
</script>

<svelte:head>
	<title>{data.article.title} - LBP Noticias</title>
</svelte:head>

<div class="grid gap-8">
	<div class="flex flex-col gap-8 md:(grid grid-cols-12)">
		<main class="col-span-8 grid gap-8">
			<div class="px-4 grid gap-4">
				<header>
					<div class="tag-container">
						<Tag as="a" variant="geo-reach" size="big" value={data.article.geographic_reach} />
						{#each data.article.topics as category (category)}
							<Tag as="a" variant="category" size="big" value={category} />
						{/each}
					</div>
					<h1 class="font-bold text-top-light dark:text-top text-4xl">
						{data.article.title}
					</h1>
				</header>
				<!-- TODO: REFACTOR THIS -->
				<div class="flex items-center gap-12">
					<!-- ARTICLE-TIME -->
					<div class="grid gap-2">
						<div>
							<Time label="Publicado" icon={CalendarPlus} time={data.article.created_at} />
							{#if data.article.updated_at}
								<Time label="Actualizado" icon={CalendarCog} time={data.article.updated_at} />
							{/if}
						</div>
					</div>
					<!-- ARTICLE-BUTTON-COLLECTION -->
					<div>
						<a
							class="size-10 grid place-content-center bg-button-bg-color-light dark:bg-button-bg-color rounded-md"
							href="/dashboard/article/edit/{data.article.id}"
							aria-label="Actualizar Noticia"
							title="Actualizar Noticia"
						>
							<Cog />
						</a>
					</div>
				</div>
			</div>
			<figure class="grid gap-2">
				<img
					class="rounded-md w-full aspect-ratio-auto object-cover object-center"
					src={data.article.image_url}
					alt={data.article.image_url}
				/>
				<figcaption class="px-4 font-tinos text-sm">
					<span class="text-text-color-side-light dark:text-text-color-side">
						{data.article.image_description} (Fuente: {data.article.image_src})
					</span>
				</figcaption>
			</figure>
			<div>
				<p class="px-4 font-tinos whitespace-pre-wrap lg:text-lg">
					{data.article.content}
				</p>
			</div>
		</main>
		<aside class="col-span-4">
			<ArticleColumn articles={data.featured}>
				<H2>
					Mas de
					<a class="link underline" href="/"> LBP </a>
				</H2>
			</ArticleColumn>
		</aside>
	</div>
	{#if data.related.length > 1}
		<section class="grid gap-4">
			<H2>
				Mas en
				<a class="link underline" href="/articles/{data.article.geographic_reach.toLowerCase()}">
					{reach}es
				</a>
			</H2>
			<div class="article-collection">
				{#each data.related as article (article.id)}
					<Article variant="medium" {article} />
				{/each}
			</div>
		</section>
	{/if}
</div>

<!-- <main class="grid gap-12">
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
</main> -->
