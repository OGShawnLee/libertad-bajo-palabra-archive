<script>
	import { Button, CardCollection, H1, H2, Input, Paragraph, Select } from '$lib/components';

	export let data;
</script>

<svelte:head>
	<title>Busqueda - LBP Noticias</title>
</svelte:head>

<main class="grid gap-10">
	<div class="grid gap-4">
		<H1 variant="page">Busqueda</H1>
		<Paragraph>
			Encuentre las noticias que necesite de entre los miles de artículos que tenemos en nuestra
			base de datos.
		</Paragraph>
		<form class="grid gap-4" method="get">
			<div class="flex items-center gap-2">
				<Input.Label for="term" label="Termino de busqueda" hidden />
				<Input.Input id="term" variant="search-input" placeholder="Busque por título o contenido" />
				<div class="hidden sm:block">
					<Button variant="main" size="h-12" type="submit">Buscar</Button>
				</div>
				<div class="sm:hidden">
					<Button variant="square-main" size="size-12" icon="bxs-search" type="submit" />
				</div>
			</div>
			<div class="grid gap-2 sm:grid-cols-2">
				<Select variant="geographic-reach" />
				<Select variant="categories" />
			</div>
		</form>
	</div>
	<CardCollection variant="row-collection" rows={3}>
		<div slot="heading">
			<H2>Resultados</H2>
			{#if data.term}
				<p>Mostrando <b>12</b> artículos para <b>{data.term}</b></p>
			{:else}
				<p>Mostrando <b>12</b> artículos</p>
			{/if}
		</div>
	</CardCollection>
</main>
