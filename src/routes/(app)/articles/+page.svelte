<script lang="ts">
  import { Collection, Text } from "@components";

  export let data;

function sliceAndRest<T>(take: number, items: T[]) {
    return [items.slice(0, take), items.slice(take)];
  }

  const [firstRow, secondRow] = sliceAndRest(6, data.articles);
</script>

<svelte:head>
  <title>Avenida Principal - LBP Noticias</title>
</svelte:head>

<main class="grid gap-24">
  <Collection.Article variant="2-row-collection" articles={firstRow}>
    <h1 class="heading heading--1" slot="heading">Avenida Principal</h1>
  </Collection.Article>
  <Collection.Article variant="row-collection" articles={secondRow}>
    <div slot="heading">
      <h2 class="heading heading--2">
        Más en <span class="font-black">Avenida Principal</span>
      </h2>
      <Text.Paragraph>
        Mostrando <strong>{secondRow.length}</strong> artículos.
      </Text.Paragraph>
    </div>
  </Collection.Article>
</main>