<script>
	import { DropdownMenu } from "bits-ui";
	import { Button } from "@components";
	import { File, Folder, NotebookPen, ScrollText } from "lucide-svelte";
	import { UserState } from "@state";
	import { fade } from "svelte/transition";

	const user = UserState.getContext();
</script>

{#if $user}
	<DropdownMenu.Root>
		<DropdownMenu.Trigger asChild let:builder>
			<Button.Square size="size-10" icon={File} label="Crear Contenido" builders={[builder]} />
		</DropdownMenu.Trigger>
		<DropdownMenu.Content
			class="popover-content shadow-lg"
			sideOffset={16}
			transition={fade}
			transitionConfig={{ duration: 150 }}
		>
			<DropdownMenu.Item class="popover-card-option group" href="/dashboard/editor/article/start">
				<div class="popover-card-option-icon-container">
					<NotebookPen />
				</div>
				<div>
					<div class="popover-card-option-heading">Borrador</div>
					<div class="popover-card-option-description">Cree un nuevo borrador de noticia.</div>
				</div>
			</DropdownMenu.Item>
			<DropdownMenu.Item class="popover-card-option group" href="/dashboard/editor/column">
				<div class="popover-card-option-icon-container">
					<Folder />
				</div>
				<div>
					<h3 class="popover-card-option-heading">Columna</h3>
					<p class="popover-card-option-description">
						Cree una nueva página de columna y añada articulos de opinión.
					</p>
				</div>
			</DropdownMenu.Item>
			<DropdownMenu.Item
				class="popover-card-option group"
				href="/dashboard/editor/opinion/start"
				let:builder
			>
				<div class="popover-card-option-icon-container">
					<ScrollText />
				</div>
				<div>
					<h3 class="popover-card-option-heading">Artículo de Opinión</h3>
					<p class="popover-card-option-description">
						Cree un nuevo artículo de opinión para alguna de sus columnas.
					</p>
				</div>
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
{/if}

<style>
	:global(.popover-content) {
		--uno: "with-border z-50 p-4 grid bg-milleu-light dark:bg-milleu";
	}

	:global(.popover-card-option) {
		--uno: "p-4 flex items-center gap-4 outline-none data-[highlighted]:(bg-button-light dark:bg-button)";
	}

	:global(.popover-card-option-icon-container) {
		--uno: "with-border button-square-12 group-data-[highlighted]:text-ground dark:group-data-[highlighted]:text-summit";
	}

	:global(.popover-card-option-heading) {
		--uno: "heading";
	}

	:global(.popover-card-option-description) {
		--uno: "text-sm text-lesser";
	}
</style>
