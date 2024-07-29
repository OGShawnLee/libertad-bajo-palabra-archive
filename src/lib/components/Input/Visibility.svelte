<script lang="ts">
	import { Button } from '@components/Button';
  import { Eye, EyeOff }  from "lucide-svelte";

	export let type: string;

	$: isVisible = type === 'text';
</script>

<Button.Square
	icon={isVisible ? EyeOff : Eye}
	size="size-12"
	label={isVisible ? 'Mostrar' : 'Ocultar'}
	on:click={() => (type = isVisible ? 'password' : 'text')}
/>