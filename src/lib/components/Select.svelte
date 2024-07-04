<script lang="ts" generics="T">
	import type { Selected } from 'bits-ui';
	import { Select } from 'bits-ui';
	import { Control, FieldErrors, Label } from 'formsnap';
	import { ChevronDown, Check } from 'lucide-svelte';
	import { createEventDispatcher } from 'svelte';

	let initial: { value: T; label: string } | { value: T; label: string }[];

	export { initial as default };
	export let label: string;
	export let multiple = false;
	export let placeholder: string;
	export let pairings: [value: T, label: string][];

	const dispatch = createEventDispatcher< { "change": Selected<T> | Selected<T>[] | undefined}>();
</script>

<div class="input-group-container">
	<Control let:attrs>
		<Label class="input-group-label px-4">{label}</Label>
		<Select.Root
			selected={initial}
			{multiple}
			onSelectedChange={(event) => {
				dispatch("change", event)
			}}
		>
			{#if multiple && Array.isArray(initial)}
				{#each initial as { value } (value)}
					<Select.Input name={attrs.name} {value} />
				{/each}
			{:else}
				<Select.Input name={attrs.name} />
			{/if}
			<Select.Trigger
				class="h-12 px-4 py-2 flex items-center justify-between bg-button-bg-color-light dark:bg-button-bg-color rounded-lg"
				{...attrs}
			>
				<Select.Value {placeholder} />
				<ChevronDown />
			</Select.Trigger>
			<Select.Content
				class="z-10 p-1 flex flex-col gap-1 bg-bot-light dark:bg-bot rounded-lg overflow-y-auto"
				sideOffset={12}
			>
				{#each pairings as [english, spanish] (english)}
					<Select.Item
						class="h-9 px-3 flex items-center justify-between cursor-pointer rounded-md text-text-color-side data-[selected]:(text-main-light dark:text-main bg-bg-color-light dark:bg-bg-color) data-[highlighted]:(text-top-light dark:!text-top)"
						value={english}
						label={spanish}
					>
						{spanish}
						<Select.ItemIndicator class="ml-auto" asChild={false}>
							<Check />
						</Select.ItemIndicator>
					</Select.Item>
				{/each}
			</Select.Content>
		</Select.Root>
		<FieldErrors class="input-group-error" />
	</Control>
</div>
