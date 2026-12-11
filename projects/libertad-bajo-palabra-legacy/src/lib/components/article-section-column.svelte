<script lang="ts">
	import type { Article as iArticle } from '$lib/interfaces';
	import Column from '$lib/components/article-column.svelte';
	import { H2 } from '$lib/components/Heading';

	export let articles: {
		international: Omit<iArticle, 'image_key'>[];
		national: Omit<iArticle, 'image_key'>[];
		statal: Omit<iArticle, 'image_key'>[];
		local: Omit<iArticle, 'image_key'>[];
	};
</script>

<section class="grid gap-8">
	<H2>
		<slot />
	</H2>
	<div class="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
		<Column articles={articles.international}>
			<h3 class="sr-only">Internacional</h3>
		</Column>
		<Column articles={articles.national}>
			<h3 class="sr-only">Nacional</h3>
		</Column>
		<Column articles={articles.statal}>
			<h3 class="sr-only">Estatal</h3>
		</Column>
		<Column articles={articles.local}>
			<h3 class="sr-only">Local</h3>
		</Column>
	</div>
</section>
