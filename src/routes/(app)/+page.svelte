<script>
	import { Card, Collection } from "@components";

	export let data;
</script>

<svelte:head>
	<title>LBP Noticias</title>
</svelte:head>

<main class="grid gap-24">
	<h1 class="sr-only">LBP Noticias</h1>
	<Collection.Article variant="landing" articles={data.featured}>
		<h2 class="sr-only" slot="heading">Avenida Principal</h2>
	</Collection.Article>
	<Collection.Article title="Política" variant="2-row-collection" articles={data.politics} />
	<Collection.Opinion title="Opinión" variant="landing" opinions={data.opinions} />
	<section class="grid gap-8">
		<header class="px-4 sm:px-0">
			<h2 class="heading heading--2">Crimen</h2>
		</header>
		<div class="card-collection-gap grid items-start sm:grid-cols-2 lg:grid-cols-4">
			<section class="grid gap-16">
				<h3 class="sr-only">Internacional</h3>
				<Card.Article size="medium" article={data.crime.international[0]} />
				<div class="grid gap-12">
					<Card.Article size="small" article={data.crime.international[1]} />
					<Card.Article size="small" article={data.crime.international[2]} />
					<Card.Article size="small" article={data.crime.international[3]} />
					<Card.Article size="small" article={data.crime.international[4]} />
				</div>
			</section>
			<section class="grid gap-16">
				<h3 class="sr-only">Nacional</h3>
				<Card.Article size="medium" article={data.crime.national[0]} />
				<div class="grid gap-12">
					<Card.Article size="small" article={data.crime.national[1]} />
					<Card.Article size="small" article={data.crime.national[2]} />
					<Card.Article size="small" article={data.crime.national[3]} />
					<Card.Article size="small" article={data.crime.national[4]} />
				</div>
			</section>
			<section class="grid gap-16">
				<h3 class="sr-only">Estatal</h3>
				<Card.Article size="medium" article={data.crime.statal[0]} />
				<div class="grid gap-12">
					<Card.Article size="small" article={data.crime.statal[1]} />
					<Card.Article size="small" article={data.crime.statal[2]} />
					<Card.Article size="small" article={data.crime.statal[3]} />
					<Card.Article size="small" article={data.crime.statal[4]} />
				</div>
			</section>
			<section class="grid gap-16">
				<h3 class="sr-only">Local</h3>
				<Card.Article size="medium" article={data.crime.local[0]} />
				<div class="grid gap-12">
					<Card.Article size="small" article={data.crime.local[1]} />
					<Card.Article size="small" article={data.crime.local[2]} />
					<Card.Article size="small" article={data.crime.local[3]} />
					<Card.Article size="small" article={data.crime.local[4]} />
				</div>
			</section>
		</div>
	</section>
</main>
