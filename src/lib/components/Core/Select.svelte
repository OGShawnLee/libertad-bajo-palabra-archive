<script lang="ts">
	import { Icon } from '$lib/components/Icon';
	import { Select } from 'bits-ui';
	import { fade } from 'svelte/transition';

	export let items: { value: string; label: string }[];
	export let selected: { value: string; label: string };
	export let placeholder: string;
	export let label: string;
	export let multiple = false;
	export let icon: string;
</script>

<!-- 
	* UNIVERAL STYLING FOR INPUT SELECT (TRIGGER) TEXTAREA
	input-core: "w-full px-4 outline-none border border-button-light dark:border-button font-supreme placeholder-text-summit focus:(border-summit-light border-summit)"
	* ONLY FOR SELECT (TRIGGER) N INPUT
	select-n-input: "h-12"
	* ONLY FOR SELECT (TRIGGER) N TEXTAREA
	select-n-text-area: "bg-transparent"
	
	? NOTE: THE FOLLOWING ARE NOT INCLUDED IN UNO.CONFIG.TS SHORTCUTS
	* ONLY FOR INPUT
	input: "input-core bg-milleu-light dark:bg-milleu font-medium text-summit-light dark:text-summit"
	* ONLY FOR SELECT (TRIGGER)
	select: "input-core min-w-60 inline-flex items-center gap-3"
	* ONLY FOR SELECT (TEXTAREA)
	text-area: "input-core min-h-12 py-3"
-->

<Select.Root {items} {selected} {multiple}>
	<div class="w-full grid gap-2 sm:w-initial">
		<Select.Label class="px-4 text-summit-light dark:text-summit">{label}</Select.Label>
		<Select.Trigger
			class="input-core select-n-input select-n-text-area min-w-60 inline-flex items-center gap-3"
		>
			<Select.Value class="font-roboto" {placeholder} />
			<Icon.Icon icon="{icon} ml-auto text-lesser-light dark:text-lesser" />
		</Select.Trigger>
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
	</div>
	<Select.Input name="geographic-reach" />
</Select.Root>
