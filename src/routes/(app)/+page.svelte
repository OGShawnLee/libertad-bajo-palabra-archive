<script>
	import { Card } from "@components";

	export let data;
</script>

<svelte:head>
	<title>LBP Noticias</title>
</svelte:head>

<main class="grid gap-24">
	<h1 class="sr-only">LBP Noticias</h1>
	<Card.Article.Collection variant="landing" articles={data.featured} >
		<h2 class="sr-only" slot="heading">Avenida Principal</h2>
	</Card.Article.Collection>
	<Card.Article.Collection title="Política" variant="2-row-collection" articles={data.politics} />
	<Card.Opinion.Collection title="Opinión" variant="landing"  />
	<section class="grid gap-8">
		<header class="px-4 sm:px-0">
			<h2 class="heading heading--2">Economía</h2>
		</header>
		<div class="card-collection-gap grid sm:grid-cols-2 lg:grid-cols-4">
			{#each ["LOCAL", "STATAL", "NATIONAL", "INTERNATIONAL"] as geographic_reach}
				<section class="grid gap-12">
					<h3 class="sr-only">{geographic_reach}</h3>
					<Card.Article.Root size="medium" />
					<div class="grid gap-8">
						<Card.Article.Root size="small" />
						<Card.Article.Root size="small" />
						<Card.Article.Root size="small" />
						<Card.Article.Root size="small" />
					</div>
				</section>
			{/each}
		</div>
	</section>
</main>
