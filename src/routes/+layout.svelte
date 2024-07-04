<script>
  import "virtual:uno.css";
  import "@unocss/reset/tailwind-compat.css";
  import { ModeWatcher } from "mode-watcher";
</script>

<ModeWatcher defaultMode={"dark"} />
<slot />

<style>
  :global(body) {
    @apply bg-bg-color-light dark:bg-bg-color font-roboto text-text-color-light dark:text-text-color;
  }
</style>