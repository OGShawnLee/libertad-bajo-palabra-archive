<script>
  import { CardCollection } from "$lib/components";
</script>

<svelte:head>
  <title>LPB Noticias</title>
</svelte:head>

<main class="grid gap-20">
  <CardCollection variant="landing-hero" title="Avenida Principal" />
  <CardCollection variant="2-3-grid" title="Crimen" />
  <CardCollection variant="4-columns" title="Política" />
  <CardCollection variant="2-3-grid" title="Economía" />
</main>