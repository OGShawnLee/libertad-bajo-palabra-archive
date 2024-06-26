<script lang="ts">
	import { PencilRuler } from 'lucide-svelte';
	import { formatter } from '$lib';

	export let article: {
		id: string;
		title: string;
		content: string;
		created_at: Date;
		image_url: string;
		image_description: string;
		image_src: string;
	};
</script>

<article class="relative flex flex-col gap-4">
	<img class="rounded-t-xl" src={article.image_url} alt={article.image_description} />
	<div class="px-2 flex flex-col gap-2">
		<time class="time" datetime={article.created_at.toISOString()}>
			Publicado el {formatter.format(article.created_at)}
		</time>
		<h3 class="font-bold text-black text-xl lg:text-2xl">
			<a class="link-dark" href="/article/{article.id}">
				{article.title}
			</a>
		</h3>
		<p class="whitespace-pre-wrap font-tinos text-neutral-800 md:text-lg">
			{article.content.slice(0, 256) + '...'}
		</p>
		<a
			class="absolute top-3 right-3 size-10 grid place-content-center outline-none border-2 border-transparent rounded-lg shadow-lg bg-white/75 backdrop-filter backdrop-blur-sm text-neutral-600 focus:(border-blue-600 text-blue-600 ring-1 ring-white) hover:text-blue-600"
			href="/dashboard/article/edit/{article.id}"
			aria-label="Editar Articulo"
			title="Editar Articulo"
		>
			<PencilRuler />
		</a>
	</div>
</article>

<style>
	img {
		aspect-ratio: 16 / 10;
	}
</style>
