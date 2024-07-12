<script>
  import { CardCollection, Main } from "$lib/components";
</script>

<svelte:head>
  <title>LPB Noticias</title>
</svelte:head>

<Main gap="gap-20">
  <CardCollection variant="landing-hero" title="Avenida Principal" />
  <CardCollection variant="2-3-grid" title="Crimen" />
  <CardCollection variant="4-columns" title="Política" />
  <CardCollection variant="2-3-grid" title="Economía" />
</Main>