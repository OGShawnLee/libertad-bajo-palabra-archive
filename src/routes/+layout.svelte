<script>
	import "uno.css";
	import "@unocss/reset/tailwind-compat.css";
	import { ModeWatcher } from "mode-watcher";
	import { UserState } from "@state";
	import { Toaster } from "@components";

	export let data;

	const currentUser = UserState.mount(data.currentUser);
	$: currentUser.set(data.currentUser);
</script>

<ModeWatcher defaultMode="dark" />
<Toaster />

<slot />

<style>
	:global(body) {
		--uno: "bg-milleu-light dark:bg-milleu font-inter text-common-light dark:text-common";
	}
</style>
