<script lang="ts">
	import { Button } from '../Button';

	export let type: string;

	$: isVisible = type === 'text';
</script>

<Button.Square
	icon={isVisible ? 'bx-show' : 'bx-hide'}
	size="12"
	label={isVisible ? 'Mostrar' : 'Ocultar'}
	on:click={() => (type = isVisible ? 'password' : 'text')}
/>
