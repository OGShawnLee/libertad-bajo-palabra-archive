<script lang="ts">
	import Content from './Tooltip.svelte';
	import { Tooltip } from 'bits-ui';
	import { Icon } from "$lib/components/Icon";

	export let active = false;
	export let disabled: boolean;
	export let icon: string;
  export let label: string;
</script>

<Tooltip.Root>
	<Tooltip.Trigger asChild let:builder>
		<button
			class="h-12 w-full grid place-content-center outline-none bg-transparent border border-transparent text-lesser dark:text-lesser-light focus:(border-summit-light dark:border-summit) hover:(text-button dark:text-button-light)"
			data-active={active ? active : undefined}
			data-disabled={disabled ? disabled : undefined}
			{disabled}
			type="button"
			use:builder.action
			{...builder}
			on:click
		>
			<Icon.Icon {icon} />
		</button>
	</Tooltip.Trigger>
	<Content {label} />
</Tooltip.Root>

<style>
	button[data-active] {
		--uno: 'text-summit-light dark:text-summit';
	}

	button[data-disabled] {
		--uno: 'text-disabled-light dark:text-disabled';
	}
</style>
