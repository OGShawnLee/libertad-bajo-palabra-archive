<script lang="ts">
	import { mode, toggleMode } from 'mode-watcher';
	import { Moon, Sun } from 'lucide-svelte';
</script>

<button
	class="size-10 grid place-content-center border border-button-light dark:border-button"
	type="button"
	on:click={toggleMode}
>
	<svelte:component this={$mode === 'dark' ? Sun : Moon} />
</button>
