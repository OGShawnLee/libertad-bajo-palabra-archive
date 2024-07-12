<script lang="ts">
  export let gap: "gap-10" | "gap-20";
</script>

<main class="grid {gap}">
  <slot />
</main>
