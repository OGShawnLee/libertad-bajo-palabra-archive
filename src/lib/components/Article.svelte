<script lang="ts">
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
	<img src={article.image_url} alt={article.image_description} />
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
			class="absolute bottom-full right-0 button-link-orange grid place-content-center text-sm"
			href="/dashboard/article/edit/{article.id}"
			aria-label="Editar Articulo"
			title="Editar Articulo"
		>
			Editar Articulo
		</a>
	</div>
</article>

<style>
	img {
		aspect-ratio: 3 / 2;
	}
</style>
