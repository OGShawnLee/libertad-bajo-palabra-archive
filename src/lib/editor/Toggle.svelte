<script lang="ts">
  import { Button } from "$lib/components"

  export let icon: string
  export let active = false;
  export let disabled = false;
  export let tooltip: string;
</script>

<!-- 
  * UNIVERSAL STYLING FOR BUTTON
  button: "bg-transparent outline-none border border-button-light dark:border-button focus:(border-summit-light border-summit)"" 
-->

<Button
  variant="editor-toggle"  
  active={active ? active : undefined}
  disabled={disabled ? disabled : undefined}
  size="size-10"
  {icon}
  {tooltip}
  on:click
/>
