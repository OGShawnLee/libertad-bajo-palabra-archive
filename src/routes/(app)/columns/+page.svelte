<script>
  import { ColumnCollection, H1, Main } from "$lib/components"
</script>

<svelte:head>
  <title>Columnas - LBP Noticias</title>
</svelte:head>

<Main gap="gap-10">
  <header class="px-4 sm:px-0">
    <H1 variant="page">Columnas</H1>    
  </header>
  <ColumnCollection variant="grid-3-4" title="Lo Ultimo" />
  <ColumnCollection variant="4-columns" title="Anteriores" />
</Main>