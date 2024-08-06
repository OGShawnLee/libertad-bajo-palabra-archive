<script>
	import { Collection } from "@components";
</script>

<svelte:head>
	<title>Opiniones | LBP Noticias</title>
</svelte:head>

<main class="grid gap-24">
	<h1 class="sr-only">Opiniones | LBP Noticias</h1>
	<Collection.Opinion title="Opiniones" variant="landing"  />
	<Collection.Opinion title="Más" variant="row-collection"  />
</main>
