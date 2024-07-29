<script lang="ts">
  export let icon: IconProp | undefined = undefined;
</script>

<slot>
  <svelte:component this={icon} />
</slot>