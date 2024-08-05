<script lang="ts">
  import { Card, Text } from "@components";

  export let data;
</script>

<svelte:head>
  <title>{data.reach} - LBP Noticias</title>
</svelte:head>

<main class="grid gap-24">
  <Card.Article.Collection variant="landing" articles={data.featured}>
    <h1 class="heading heading--1" slot="heading">{data.reach}es</h1>
  </Card.Article.Collection>
  <Card.Article.Collection title="Política" variant="row-collection" articles={data.politics} />
  <Card.Article.Collection title="Crimen" variant="2-row-collection" articles={data.crime} />
  <Card.Article.Collection variant="row-collection" articles={data.rest}>
    <div slot="heading">
      <h2 class="heading heading--2">
        Más en <span class="font-black">{data.reach}es</span>
      </h2>
      <Text.Paragraph>
        Mostrando <strong>{data.rest.length}</strong> artículos.
      </Text.Paragraph>
    </div>
  </Card.Article.Collection>
</main>