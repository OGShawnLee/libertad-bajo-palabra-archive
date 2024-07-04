<script lang="ts">
  import type { Article as iArticle } from "$lib/interfaces"
  import Article from "$lib/components/Article.svelte"
  import { H1, H2 } from "$lib/components/Heading"

  export let as: "h1" | "h2";
  export let articles: Omit<iArticle, "image_key">[];
</script>

<section class="grid gap-8">
  <svelte:component this={as === "h1" ? H1 : H2}>
    <slot />
  </svelte:component>
  <div class="grid gap-10">
    <div class="grid gap-5 md:grid-cols-2">
      <Article variant="large" article={articles[0]}/>
      <Article variant="large" article={articles[1]}/>
    </div>
    <div class="grid gap-5 md:grid-cols-3">
      <Article variant="medium" article={articles[2]}/>
      <Article variant="medium" article={articles[3]}/>
      <Article variant="medium" article={articles[4]}/>
    </div>
  </div>
</section>