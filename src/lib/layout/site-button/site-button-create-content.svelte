<script>
	import { Popover } from "bits-ui";
	import { Button } from "@components";
	import { File, Folder, NotebookPen, ScrollText } from "lucide-svelte";
	import { UserState } from "@state";
	import { fade } from "svelte/transition";

	const user = UserState.getContext();
</script>

{#if $user}
	<Popover.Root>
		<Popover.Trigger asChild let:builder>
			<Button.Square size="size-10" icon={File} label="Crear Contenido" builders={[builder]} />
		</Popover.Trigger>
		<Popover.Content
			class="popover-content"
			sideOffset={16}
			transition={fade}
			transitionConfig={{ duration: 150 }}
		>
			<a class="popover-card-option" href="/dashboard/editor/article/start">
				<div class="popover-card-option-icon-container">
					<NotebookPen />
				</div>
				<div>
					<h3 class="popover-card-option-heading">Borrador</h3>
					<p class="popover-card-option-description">Cree un nuevo borrador de noticia.</p>
				</div>
			</a>
			<a class="popover-card-option" href="/dashboard/editor/column">
				<div class="popover-card-option-icon-container">
					<Folder />
				</div>
				<div>
					<h3 class="popover-card-option-heading">Columna</h3>
					<p class="popover-card-option-description">
						Cree una nueva página de columna y añada articulos de opinión.
					</p>
				</div>
			</a>
			<a class="popover-card-option" href="/dashboard/editor/opinion/start">
				<div class="popover-card-option-icon-container">
					<ScrollText />
				</div>
				<div>
					<h3 class="popover-card-option-heading">Artículo de Opinión</h3>
					<p class="popover-card-option-description">
						Cree un nuevo artículo de opinión para alguna de sus columnas.
					</p>
				</div>
			</a>
		</Popover.Content>
	</Popover.Root>
{/if}

<style>
	:global(.popover-content) {
		--uno: "with-border z-50 p-4 grid gap-4 bg-ground-light dark:bg-ground";
	}

	:global(.popover-card-option) {
		--uno: "group p-4 flex items-center gap-4 with-border hover:(bg-milleu-light dark:bg-milleu)";
	}

	:global(.popover-card-option-icon-container) {
		--uno: "with-border button-square-12 group-focus:text-summit-light dark:group-focus:text-summit group-hover:text-summit-light dark:group-hover:text-summit";
	}

	:global(.popover-card-option-heading) {
		--uno: "heading";
	}

	:global(.popover-card-option-description) {
		--uno: "text-sm text-lesser";
	}
</style>
