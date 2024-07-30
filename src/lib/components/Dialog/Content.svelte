<script lang="ts">
	import { Dialog } from "bits-ui";
	import { Button, Separator } from "@components";
	import { X } from "lucide-svelte";

	export let title: string;
</script>

<Dialog.Portal>
	<Dialog.Overlay class="dialog-overlay" />
	<Dialog.Content class="dialog dialog--fixed">
		<header class="flex items-center justify-between">
			<Dialog.Title asChild let:builder>
				<h2 class="heading heading--2" use:builder.action {...builder}>
					{title}
				</h2>
			</Dialog.Title>
			<!-- 
        ? WE USE THIS AS A "PLACEHOLDER" FOR THE CLOSE BUTTON IN ORDER TO BETTER CENTER THE HEADING 
        ? SINCE IT TAKES UP SPACE IN THE LAYOUT WITHOUT BEING VISIBLE
      -->
			<div class="button-square-10" aria-hidden />
		</header>
		<Separator class="-mx-4 mt-8 mb-4 sm:-mx-8" />
		<slot />
		<Dialog.Close asChild let:builder>
			<div class="absolute top-8 right-4">
				<Button.Square size="size-10" icon={X} label="Cerrar Ventana" builders={[builder]} />
			</div>
		</Dialog.Close>
	</Dialog.Content>
</Dialog.Portal>
