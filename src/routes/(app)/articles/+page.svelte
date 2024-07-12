<script>
  import { CardCollection, H1, H2, Main } from "$lib/components";

  let count = 8;
</script>

<svelte:head>
  <title>Avenida Principal</title>
</svelte:head>

<Main gap="gap-20">
  <CardCollection variant="2-3-grid">
    <H1 variant="page" slot="heading">
      Avenida Principal
    </H1>
  </CardCollection>
  <CardCollection variant="4-columns" title="En distintas Regiones" />
  <CardCollection variant="row-collection" rows={2} loading bind:count>
    <div slot="heading">
      <H2>Más en Avenida Principal</H2>
      <p>Mostrando <b>{count}</b> artículos</p>
    </div>
  </CardCollection>
</Main>