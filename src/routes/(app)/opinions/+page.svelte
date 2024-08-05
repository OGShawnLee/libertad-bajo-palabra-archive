<script>
	import { Card } from "@components";
</script>

<svelte:head>
	<title>Opiniones | LBP Noticias</title>
</svelte:head>

<main class="grid gap-24">
	<h1 class="sr-only">Opiniones | LBP Noticias</h1>
	<Card.Opinion.Collection title="Opiniones" variant="landing"  />
	<Card.Opinion.Collection title="Más" variant="row-collection"  />
</main>
