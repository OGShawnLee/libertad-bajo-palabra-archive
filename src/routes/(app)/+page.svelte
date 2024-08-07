<script>
	import { Card, Collection } from "@components";

	export let data;
</script>

<svelte:head>
	<title>LBP Noticias</title>
</svelte:head>

<main class="grid gap-24">
	<h1 class="sr-only">LBP Noticias</h1>
	<Collection.Article variant="landing" articles={data.featured} >
		<h2 class="sr-only" slot="heading">Avenida Principal</h2>
	</Collection.Article>
	<Collection.Article title="Política" variant="2-row-collection" articles={data.politics} />
	<Collection.Opinion title="Opinión" variant="landing" opinions={data.opinions} />
	<section class="grid gap-8">
		<header class="px-4 sm:px-0">
			<h2 class="heading heading--2">Economía</h2>
		</header>
		<div class="card-collection-gap grid sm:grid-cols-2 lg:grid-cols-4">
			{#each ["LOCAL", "STATAL", "NATIONAL", "INTERNATIONAL"] as geographic_reach}
				<section class="grid gap-12">
					<h3 class="sr-only">{geographic_reach}</h3>
					<Card.Article size="medium" />
					<div class="grid gap-8">
						<Card.Article size="small" />
						<Card.Article size="small" />
						<Card.Article size="small" />
						<Card.Article size="small" />
					</div>
				</section>
			{/each}
		</div>
	</section>
</main>
