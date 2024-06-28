<script lang="ts">
	import type { Article } from "$lib/interfaces" 
	import { formatter } from '$lib';
	import { GEOReach } from '$lib/schema';

	export let article: Omit<Article, "image_key">

	const reach = GEOReach.find(({ english }) => english === article.geographic_reach)!.spanish;
</script>

<article class="relative">
	<div class="flex justify-between">
	<div class="px-4 h-8 grid place-content-center bg-neutral-100">
		<span class="uppercase text-neutral-600 text-sm">{reach}</span>
	</div>
		<a
			class="button-link-orange grid place-content-center text-sm"
			href="/dashboard/article/edit/{article.id}"
			aria-label="Editar Articulo"
			title="Editar Articulo"
		>
			Editar Articulo
		</a>
	</div>
	<div class="flex flex-col gap-4">
		<img src={article.image_url} alt={article.image_description} />
		<div class="px-2 flex flex-col gap-2">
			<time class="time" datetime={article.created_at.toISOString()}>
				Publicado el {formatter.format(article.created_at)}
			</time>
			<h3 class="font-bold text-black text-xl 2xl:text-2xl">
				<a class="link-dark" href="/article/{article.id}">
					{article.title}
				</a>
			</h3>
			<p class="whitespace-pre-wrap font-tinos text-neutral-800 2xl:text-lg">
				{article.content.slice(0, 256) + '...'}
			</p>
		</div>
	</div>
</article>

<style>
	img {
		aspect-ratio: 3 / 2;
	}
</style>
