<script>
	import 'uno.css';
	import '@unocss/reset/tailwind-compat.css';
	import { ModeWatcher } from 'mode-watcher';
	import { UserState } from '@state';

	export let data;

	const currentUser = UserState.mount(data.currentUser);
	$: currentUser.set(data.currentUser);
</script>

<ModeWatcher defaultMode="dark" />

<slot />

<style>
	:global(body) {
		--uno: 'bg-milleu-light dark:bg-milleu font-geist text-common-light dark:text-common';
	}
</style>
