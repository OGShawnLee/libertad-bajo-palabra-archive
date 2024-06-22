<script>
  import "virtual:uno.css";
  import "@unocss/reset/tailwind-compat.css";
</script>

<slot />

<style>
  :global(body) {
    @apply font-raleway text-neutral-500;

  }
</style>