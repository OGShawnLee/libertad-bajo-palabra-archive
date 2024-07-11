<script lang="ts">
  export let color: "text-lesser-light dark:text-lesser" | string = "text-lesser-light dark:text-lesser";
  export let variant: "input-label-container" | "icon-container" = "icon-container";
</script>

{#if variant == "input-label-container"}
  <div class="pl-4 flex gap-2 items-center {color} group-focus-within:text-accent-light dark:group-focus-within:text-accent">
    <slot />
  </div>
{/if}

{#if variant == "icon-container"}
  <div class="flex items-center gap-2 {color}">
    <slot />
  </div>
{/if}

