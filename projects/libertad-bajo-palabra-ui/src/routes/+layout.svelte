<script>
	import 'virtual:uno.css';
	import '@unocss/reset/tailwind-compat.css';
	import { ModeWatcher } from 'mode-watcher';
	import { UserState } from '$lib/state';

	export let data;

	const currentUser = UserState.mount(data.currentUser);
	$: currentUser.set(data.currentUser);
</script>

<ModeWatcher />

<slot />

<style>
	:global(body) {
		--uno: 'bg-milleu-light dark:bg-milleu font-switzer text-common-light dark:text-common';
	}
</style>
