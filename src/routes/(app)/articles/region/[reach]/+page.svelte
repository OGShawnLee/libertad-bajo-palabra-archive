<script lang="ts">
  import { Collection, Text } from "@components";

  export let data;
</script>

<svelte:head>
  <title>{data.reach} - LBP Noticias</title>
</svelte:head>

<main class="grid gap-24">
  <Collection.Article variant="landing" articles={data.featured}>
    <h1 class="heading heading--1" slot="heading">{data.reach}es</h1>
  </Collection.Article>
  <Collection.Article title="Política" variant="row-collection" articles={data.politics} />
  <Collection.Article title="Crimen" variant="2-row-collection" articles={data.crime} />
  <Collection.Article variant="row-collection" articles={data.rest}>
    <div slot="heading">
      <h2 class="heading heading--2">
        Más en <span class="font-black">{data.reach}es</span>
      </h2>
      <Text.Paragraph>
        Mostrando <strong>{data.rest.length}</strong> artículos.
      </Text.Paragraph>
    </div>
  </Collection.Article>
</main>