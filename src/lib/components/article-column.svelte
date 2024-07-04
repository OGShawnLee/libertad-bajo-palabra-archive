<script lang="ts">
	import type { Article as iArticle } from '$lib/interfaces';
	import Article from '$lib/components/Article.svelte';

	export let articles: Omit<iArticle, 'image_key'>[];
</script>

{#if articles.length > 0}
	<section class="grid gap-8">
		<slot />
		<Article variant="small" article={articles[0]} />
		<div class="grid gap-4">
			{#each articles.slice(1, 3) as article}
				<Article variant="smallest" {article} />
			{/each}
		</div>
	</section>
{/if}
