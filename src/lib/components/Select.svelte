<script lang="ts" generics="T">
	import { Select } from 'bits-ui';
	import { Control, FieldErrors, Label } from 'formsnap';
	import { ChevronDown, Check } from 'lucide-svelte';

	let initial: { value: T; label: string };

	export { initial as default };
	export let label: string;
	export let placeholder: string;
	export let pairings: [value: T, label: string][];
</script>

<div class="input-group-container">
	<Control let:attrs>
		<Label class="input-group-label pl-4">{label}</Label>
		<Select.Root selected={initial}>
			<Select.Input name={attrs.name} />
			<Select.Trigger
				class="h-12 px-4 py-2 flex items-center justify-between bg-white border border-neutral-200 hover:opacity-90"
				{...attrs}
			>
				<Select.Value {placeholder} />
				<ChevronDown />
			</Select.Trigger>
			<Select.Content
				class="z-10 p-1.2 flex flex-col gap-1.25 bg-white border border-neutral-200 focus:ring-0 overflow-y-auto"
			>
				{#each pairings as [english, spanish] (english)}
					<Select.Item
						class="h-10 px-4 flex items-center justify-between text-neutral-800 cursor-pointer focus:(z-10 text-blue-600) data-[highlighted]:(bg-blue-100 text-blue-600) data-[selected]:(bg-orange-100 text-orange-600)"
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
