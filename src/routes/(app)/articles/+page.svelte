<script>
  import { Card } from "@components";

  export let data;
</script>

<svelte:head>
  <title>Avenida Principal - LBP Noticias</title>
</svelte:head>

<main class="grid">
  <Card.Article.Collection variant="2-row-collection" articles={data.articles}>
    <h1 class="heading heading--1" slot="heading">Avenida Principal</h1>
  </Card.Article.Collection>  
</main>