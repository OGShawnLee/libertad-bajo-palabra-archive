<script>
	import { Button } from '$lib/components';
	import { mode, toggleMode } from 'mode-watcher';
</script>

<Button
	variant="square"
	size="size-10"
	icon={$mode === 'dark' ? 'bxs-sun' : 'bxs-moon'}
	darker
	on:click={toggleMode}
/>
