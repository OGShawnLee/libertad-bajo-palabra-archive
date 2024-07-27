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
    <div class="grid gap-y-8 gap-x-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card.Article size="medium" />
      <Card.Article size="medium" />
      <Card.Article size="medium" />
      <Card.Article size="medium" />
    </div>
	</section>
</main>
