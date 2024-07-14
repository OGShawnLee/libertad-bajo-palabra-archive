<script>
	import { Button } from '$lib/components';
	import { mode, toggleMode } from 'mode-watcher';
</script>

<Button.Square
	size="10"
	icon={$mode === 'dark' ? 'bxs-sun' : 'bxs-moon'}
	label={$mode === 'dark' ? 'Activar Modo Claro' : 'Activar Modo Oscuro'}
	on:click={toggleMode}
/>
