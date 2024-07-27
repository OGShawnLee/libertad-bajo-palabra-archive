<script lang="ts">
	import { Moon, Sun } from 'lucide-svelte';
	import { mode, toggleMode } from 'mode-watcher';
	import { Button } from '@components';
</script>

<Button.Square
	size="size-10"
	icon={$mode === 'dark' ? Sun : Moon}
	label={$mode === 'dark' ? 'Activar Modo Claro' : 'Activar Modo Oscuro'}
	on:click={toggleMode}
/>
