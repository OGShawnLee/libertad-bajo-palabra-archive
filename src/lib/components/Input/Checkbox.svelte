<script lang="ts">
	import Label from './Label.svelte';
	import { Checkbox } from 'bits-ui';
	import { Icon } from '$lib/components/Icon';

	export let label: string;
	export let name: string;
</script>

<div class="flex items-center">
	<Checkbox.Root
		id={name}
		aria-labelledby="{name}-label"
		class="peer button-square-8 bg-transparent outline-none border border-button-light dark:border-button focus:(border-summit-light dark:border-summit) data-[state=checked]:(bg-summit-light dark:bg-summit text-summit dark:text-summit-light) transition-all duration-150"
	>
		<Checkbox.Indicator class="inline-flex items-center justify-center" let:isChecked >
			{#if isChecked}
				<Icon.Icon icon="bx-check" />
			{/if}
		</Checkbox.Indicator>
	</Checkbox.Root>
	<Label for={name} {label} />
</div>
