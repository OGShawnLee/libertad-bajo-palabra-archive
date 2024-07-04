<script lang="ts">
	import { Article, ArticleSection, ArticleSectionColumn, H2 } from "$lib/components";

	export let data;
</script>

<svelte:head>
	<title>LBP Noticias</title>
</svelte:head>

<main class="grid gap-16">
	<section class="grid gap-8">
		<H2>		
			<a class="link-darker underline" href="/articles">
				Avenida Principal
			</a>
		</H2>
		<div class="grid gap-4 lg:grid-cols-12">
			<div class="col-span-6">
				<Article variant="large" article={data.featured[0]} />
			</div>
			<div class="col-span-6 grid content-start gap-4 sm:grid-cols-2"> 
				<Article variant="medium" article={data.featured[1]} />
				<Article variant="medium" article={data.featured[2]} />
				<Article variant="medium" article={data.featured[3]} />
				<Article variant="medium" article={data.featured[4]} />
			</div>
		</div>
		</section>
	<ArticleSection as="h2" articles={data.politics} >
		En la 
		<a class="link-darker underline" href="/articles/politics">
			Politica
		</a>
	</ArticleSection>
	<ArticleSectionColumn 
		articles={data.crime}
	>
		En el
		<a class="link-darker underline" href="/articles/crime">
			Crimen
		</a>
	</ArticleSectionColumn>
</main>
