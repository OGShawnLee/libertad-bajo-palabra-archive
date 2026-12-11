<script lang="ts">
  export let variant: "content-section" | "form-section-header" = "content-section";
  export let screenreader = false
</script>

{#if variant === "content-section"}
  <h2 class="uppercase font-semibold font-roboto text-2xl text-top-light dark:text-top" class:sr-only={screenreader}>
    <slot/>
  </h2>
{/if}

{#if variant === "form-section-header"}
  <header class="h-12 w-full px-4 flex items-center bg-bot-light dark:bg-bot rounded-lg">
    <h2 class="font-medium font-roboto text-xl text-top-light dark:text-top">
      <slot />
    </h2>
  </header>
{/if}