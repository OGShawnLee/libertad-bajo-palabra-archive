<script>
  import { CardCollection, Column, H2, Main } from "$lib/components";
	import ColumnCollection from "$lib/components/ColumnCollection.svelte";
</script>

<svelte:head>
  <title>LPB Noticias</title>
</svelte:head>

<Main gap="gap-20">
  <CardCollection variant="landing-hero" title="Avenida Principal" />
  <CardCollection variant="2-3-grid" title="Crimen" />
  <CardCollection variant="4-columns" title="Política" />
  <ColumnCollection title="Columnas" variant="grid-3-4" />
  <CardCollection variant="2-3-grid" title="Economía" />
</Main>