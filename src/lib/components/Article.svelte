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

<article class="flex flex-col gap-4">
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
	</div>
</article>

<style>
	img {
		aspect-ratio: 16 / 10;
	}
</style>
