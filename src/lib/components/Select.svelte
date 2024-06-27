<script lang="ts" generics="T extends string">
	import { createSelect } from '@melt-ui/svelte';
	import { Check, ChevronDown } from 'lucide-svelte';
	import { Control, FieldErrors } from 'formsnap';

  export { initial as default };
	export let options: { value: T; label: string }[];
	export let name: string;
  let initial: T;
  
  const defaultSelected = options.find(({ value }) => value === initial);

  if (typeof defaultSelected === 'undefined') {
    throw new Error("The initial value doesn't exist in the options");
  }

	const {
		elements: { trigger: button, menu, option, label, hiddenInput: input },
		states: { selectedLabel, open },
		helpers: { isSelected }
	} = createSelect({
		forceVisible: true,
		name: name,
    defaultSelected,
		positioning: {
			placement: 'bottom',
			fitViewport: true,
			sameWidth: true
		}
	});
</script>

<div class="input-group-container">
	<Control>
		<!-- svelte-ignore a11y-label-has-associated-control - $label contains the 'for' attribute -->
		<label class="input-group-label" use:label {...$label}> Alcance Geográfico </label>
		<input {...$input} use:input />
		<button
			class="h-12 px-3 py-2 flex items-center justify-between bg-white border border-neutral-200 transition-opacity hover:opacity-90"
			aria-label="Food"
			use:button
			{...$button}
		>
			{$selectedLabel || 'Seleccione un alcance geográfico'}
			<ChevronDown />
		</button>
		{#if $open}
			<div
				class="z-10 p-1.25 flex flex-col gap-1.25 overflow-y-auto bg-white border border-neutral-200 focus:!ring-0"
				use:menu
				{...$menu}
			>
				{#each options as { value, label } (value)}
					<div
						class="h-10 px-4 text-neutral-800 flex items-center justify-between cursor-pointer focus:(z-10 text-blue-700) data-[highlighted]:(bg-blue-50 text-blue-600) data-[selected]:(bg-orange-100 text-orange-600)"
						use:option
						{...$option({ value, label })}
					>
						<span> {label} </span>
						{#if $isSelected(value)}
							<Check />
						{/if}
					</div>
				{/each}
			</div>
		{/if}
		<FieldErrors class="input-group-error" />
	</Control>
</div>
