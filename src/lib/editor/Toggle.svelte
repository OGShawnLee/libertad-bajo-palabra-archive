<script lang="ts">
  import { Icon } from "$lib/components"

  export let icon: string
  export let active = false;
  export let disabled = false;
</script>

<!-- 
  * UNIVERSAL STYLING FOR BUTTON
  button: "bg-transparent outline-none border border-button-light dark:border-button focus:(border-summit-light border-summit)"" 
-->

<button
  class="button button-square-10 text-lesser dark:text-lesser-light hover:(text-button dark:text-button-light) cursor-pointer"
  data-active={active ? active : undefined}
  data-disabled={disabled ? disabled : undefined}
  {disabled}
  type="button"
  on:click
>
  <Icon.Icon icon={icon} />
</button>

<style>
  button[data-active] {
    --uno: "text-summit-light dark:text-summit";
  }

  button[data-disabled] {
    --uno: "text-disabled-light dark:text-disabled";
  }
</style>