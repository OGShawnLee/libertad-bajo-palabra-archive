<script lang="ts">
	import { Dialog, Separator } from 'bits-ui';
	import { Button } from '@components';
  import { X } from 'lucide-svelte';

	export let title: string;
</script>

<Dialog.Portal>
	<Dialog.Overlay class="fixed inset-0 z-50 bg-milleu-light/90 dark:bg-milleu/90" />
	<Dialog.Content
		class="fixed-center w-full z-50 p-8 bg-ground-light dark:bg-ground overflow-y-auto sm:(w-lg max-h-[calc(100vh-5rem)] border border-button-light dark:border-button) outline-none"
	>
		<header class="flex items-center justify-between">
			<Dialog.Title asChild let:builder>
				<h2 class="heading heading--2"  use:builder.action {...builder}>
					{title}
				</h2>
			</Dialog.Title>
			<!-- 
        ? WE USE THIS AS A "PLACEHOLDER" FOR THE CLOSE BUTTON IN ORDER TO BETTER CENTER THE HEADING 
        ? SINCE IT TAKES UP SPACE IN THE LAYOUT WITHOUT BEING VISIBLE
      -->
			<div class="button-square-10" aria-hidden />
		</header>
		<Separator.Root class="-mx-8 mt-8 mb-4 h-0.25 block bg-button-light dark:bg-button" />
		<slot />
		<Dialog.Close asChild let:builder>
			<div class="absolute top-8 right-8">
				<Button.Square size="size-10" icon={X} label="Cerrar Ventana" builders={[builder]} />
			</div>
		</Dialog.Close>
	</Dialog.Content>
</Dialog.Portal>