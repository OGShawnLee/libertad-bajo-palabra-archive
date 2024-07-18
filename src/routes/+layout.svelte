<script>
	import 'virtual:uno.css';
	import '@unocss/reset/tailwind-compat.css';
	import { ModeWatcher } from 'mode-watcher';
	import { UserState } from '$lib/state';

	export let data;

	const user = UserState.mount(data.user);
	$: user.set(data.user);
</script>

<ModeWatcher />

<slot />

<style>
	:global(body) {
		--uno: 'bg-milleu-light dark:bg-milleu font-supreme text-common-light dark:text-common';
	}
</style>
