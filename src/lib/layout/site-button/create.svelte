<script>
	import { DropdownMenu } from 'bits-ui';
	import { Button, Icon } from '@components';
	import { fade } from 'svelte/transition';
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger asChild let:builder>
		<Button.Square icon="bxs-file" size="10" label="Crear Contenido" builders={[builder]} />
	</DropdownMenu.Trigger>
	<DropdownMenu.Content
		class="w-full max-w-60 z-10 p-1 bg-milleu-light dark:bg-milleu outline-none border border-button-light dark:border-button"
		transition={fade}
		transitionConfig={{ duration: 150 }}
		sideOffset={8}
	>
		<DropdownMenu.Item class="dropdown-menu-item group" href="/dashboard/editor">
			<Icon.Root>
				<Icon.Icon icon="bx-news" size="text-xl" />
				<span class="group-focus-within:text-summit-light dark:group-focus-within:text-summit">
					Artículo
				</span>
			</Icon.Root>
		</DropdownMenu.Item>
		<DropdownMenu.Item class="dropdown-menu-item group" href="/dashboard/editor/column">
			<Icon.Root>
				<Icon.Icon icon="bx-folder" size="text-lg" />
				<span class="group-focus-within:text-summit-light dark:group-focus-within:text-summit">
					Columna
				</span>
			</Icon.Root>
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>

<style>
	:global(.dropdown-menu-item) {
		--uno: 'group h-10 px-3 flex items-center justify-between outline-none cursor-pointer transition duration-150 data-[highlighted]:(bg-button-light dark:bg-button) data-[selected]:(text-summit-light dark:text-summit)';
	}
</style>
