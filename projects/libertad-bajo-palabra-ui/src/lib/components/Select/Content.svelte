<script lang="ts" generics="T extends string">
	import type { Selected } from 'bits-ui';
	import { Select } from 'bits-ui';
	import { fade } from 'svelte/transition';
	import { Icon } from '$lib/components/Icon';

	export let multiple = false;
	export let items: Selected<T>[];
</script>

<Select.Content
	class="z-10 w-full p-1 {multiple
		? 'flex flex-wrap justify-evenly gap-2'
		: 'block'} bg-milleu-light dark:bg-milleu border border-button-light dark:border-button"
	transition={fade}
	transitionConfig={{ duration: 150 }}
	sideOffset={8}
>
	{#each items as { value, label } (value)}
		<Select.Item
			class="h-10 px-3 flex items-center justify-between font-general text-lesser cursor-pointer transition duration-150 data-[highlighted]:(bg-button-light dark:bg-button) data-[selected]:(text-summit-light dark:text-summit)"
			{value}
			{label}
		>
			{label}
			{#if multiple === false}
				<Select.ItemIndicator asChild={false}>
					<Icon.Icon icon="bxs-circle {multiple ? 'hidden' : 'inline'}" />
				</Select.ItemIndicator>
			{/if}
		</Select.Item>
	{/each}
</Select.Content>
