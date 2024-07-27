<script>
  import "uno.css";
  import "@unocss/reset/tailwind.css";
  import { ModeWatcher } from "mode-watcher";
</script>

<ModeWatcher defaultMode="dark" />

<slot />

<style>
  :global(body) {
    --uno: "bg-milleu-light dark:bg-milleu font-geist text-common-light dark:text-common";
  }
</style>