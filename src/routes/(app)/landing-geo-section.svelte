<script lang="ts">
	import type { Article as iArticle } from '$lib/interfaces';
	import { Article } from '$lib/components';

	export let collection: Omit<iArticle, 'image_key'>[];
	export let path: string;
	export let title: 'Locales' | 'Estatales' | 'Nacionales' | 'Internacionales';
</script>

{#if collection.length > 0}
	<section class="grid gap-4">
		<header class="flex items-center justify-between">
			<h2 class="uppercase font-roboto text-black text-lg tracking-tight">
				Noticias
				<a class="link text-blue-900 underline underline-offset-3" href="/articles/{path}">
					<b>
						{title}
					</b>
				</a>
			</h2>
		</header>
		<div class="article-collection">
			{#each collection as article (article.id)}
				<Article {article} />
			{/each}
		</div>
	</section>
{/if}
