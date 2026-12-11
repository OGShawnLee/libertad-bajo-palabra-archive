<script lang="ts">
  import type { Icon } from "lucide-svelte"
  import type { ComponentType} from "svelte"

  let className: string;
  
  export { className as class };
  export let icon: ComponentType<Icon>
  export let enabled: boolean;
  export let active: boolean;

  let element: HTMLButtonElement;

  $: if (element) {
    if (active) element.setAttribute("data-active", "true");
    else element.removeAttribute("data-active");

    if (enabled) element.removeAttribute("disabled");
    else element.setAttribute("disabled", "true");
  }
</script>

<button class={className} bind:this={element} on:click>
  <svelte:component this={icon} strokeWidth={2.5} />
</button>