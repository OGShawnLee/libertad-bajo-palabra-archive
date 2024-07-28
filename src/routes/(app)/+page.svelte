<script>
	import { Card } from '@components';
</script>

<svelte:head>
	<title>LBP Noticias</title>
</svelte:head>

<main class="grid gap-24">
	<h1 class="sr-only">LBP Noticias</h1>
	<section class="grid gap-12">
		<h2 class="sr-only">Avenida Principal</h2>
		<div>
			<Card.Article size="landing" />
		</div>
		<div class="card-row-collection">
			<Card.Article size="medium" />
			<Card.Article size="medium" />
			<Card.Article size="medium" />
			<Card.Article size="medium" />
		</div>
	</section>
	<section class="grid gap-8">
		<header class="px-4">
			<h2 class="heading heading--2">Política</h2>
		</header>
		<div class="grid gap-12">
			<div class="card-collection-gap grid md:grid-cols-2">
				<Card.Article size="large" />
				<Card.Article size="large" />
			</div>
			<div class="card-row-collection">
				<Card.Article size="medium" />
				<Card.Article size="medium" />
				<Card.Article size="medium" />
				<Card.Article size="medium" />
			</div>
		</div>
	</section>
	<section class="grid gap-8">
		<header class="px-4">
			<h2 class="heading heading--2">Economía</h2>
		</header>
		<div class="card-collection-gap grid sm:grid-cols-2 lg:grid-cols-4">
			{#each ["LOCAL", "STATAL", "NATIONAL", "INTERNATIONAL"] as geographic_reach}
				<section class="grid gap-12">
					<h3 class="sr-only">{geographic_reach}</h3>
					<Card.Article size="medium" {geographic_reach} topics={["Economía"] }/>
					<div class="grid gap-8">
						<Card.Article size="small" {geographic_reach} topics={["Economía"] }/>
						<Card.Article size="small" {geographic_reach} topics={["Economía"] }/>
						<Card.Article size="small" {geographic_reach} topics={["Economía"] }/>
						<Card.Article size="small" {geographic_reach} topics={["Economía"] }/>
					</div>
				</section>
			{/each}
		</div>
	</section>
</main>
