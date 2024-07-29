<script lang="ts">
	import { Button, Separator } from '@components';
  import { ArrowLeft } from "lucide-svelte";

	export let variant: 'sign-in' | 'sign-up';
</script>

<div class="sm:(min-h-screen grid place-content-center)">
	<main
		class="min-h-screen py-8 p-4 bg-ground-light dark:bg-ground dark:border-button sm:(min-h-fit w-lg p-8 border border-button-light)"
	>
		<header class="flex items-center justify-between">
			<h1 class="heading heading--2">
				{variant === 'sign-in' ? 'Acceso' : 'Registro'}
			</h1>
			<Button.Square size="size-10" icon={ArrowLeft} href="/" label="Salir" />
		</header>
		<Separator class="-mx-4 sm:-mx-8 mt-8 mb-4" orientation="horizontal" />
		<slot />
	</main>
</div>