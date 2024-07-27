<script>
  import "uno.css";
  import "@unocss/reset/tailwind.css";
</script>

<slot />

<style>
  :global(body) {
    --uno: "bg-ground font-geist text-common";
  }
</style>