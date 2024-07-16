<script lang="ts">
	import { Button } from '$lib/components';
	import { mode, setMode, toggleMode } from 'mode-watcher';

	export let variant: 'button' | 'options' = 'button';
</script>

{#if variant === 'button'}
	<Button.Square
		size="10"
		icon={$mode === 'dark' ? 'bxs-sun' : 'bxs-moon'}
		label={$mode === 'dark' ? 'Activar Modo Claro' : 'Activar Modo Oscuro'}
		on:click={toggleMode}
	/>
{/if}

{#if variant === 'options'}
	<div class="group flex items-center justify-between">
		<span
			class="text-xl text-lesser-light dark:text-lesser group-focus-within:text-summit-light dark:group-focus-within:text-summit"
		>
			Color
		</span>
		<div class="flex gap-2">
			<Button.Square
				size="10"
				icon="bxs-sun"
				label="Activar Modo Claro"
				on:click={() => setMode('light')}
			/>
			<Button.Square
				size="10"
				icon="bxs-moon"
				label="Activar Modo Oscuro"
				on:click={() => setMode('dark')}
			/>
		</div>
	</div>
{/if}
