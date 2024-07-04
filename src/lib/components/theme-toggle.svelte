<script>
  import { Toggle } from "bits-ui"
  import { Moon, Sun } from "lucide-svelte"
  import { mode, setMode } from "mode-watcher";
</script>

<Toggle.Root 
  class="bg-transparent"
  aria-label="Activar Tema Oscuro" 
  pressed={$mode === "dark"}
  onPressedChange={(pressed) => {
    setMode(pressed ? "dark" : "light");
  }}
>
  <svelte:component this={$mode === "dark" ? Sun : Moon}/>
</Toggle.Root>

