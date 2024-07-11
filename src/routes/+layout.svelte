<script>
  import "virtual:uno.css";
  import "@unocss/reset/tailwind-compat.css";
	import { ModeWatcher } from "mode-watcher"
</script>

<ModeWatcher />

<slot/>

<style>
  :global(body) {
    --uno: "bg-milleu-light dark:bg-milleu font-khand text-common-light dark:text-common";
  }
</style>