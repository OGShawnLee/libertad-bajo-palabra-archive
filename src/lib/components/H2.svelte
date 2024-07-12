<script lang="ts">
	import { join } from "$lib";

  let className = "";

  export { className as class };
  export let variant: "section-heading" | "article-content-heading" | "hidden" = "section-heading"
</script>

{#if variant === "section-heading"}
  <h2 class={join("uppercase text-2xl text-summit-light dark:text-summit font-semibold md:text-3xl", className)}>
    <slot />
  </h2>
{/if}

{#if variant === "article-content-heading"}
  <h2 class="text-2xl text-summit-light dark:text-summit font-semibold">
    <slot />
  </h2>
{/if}

{#if variant === "hidden"}
  <h2 class="sr-only">
    <slot/>
  </h2>
{/if}
