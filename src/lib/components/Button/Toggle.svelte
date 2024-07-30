<script lang="ts">
	import { Tooltip } from '@components/Tooltip';
	import { Icon } from '@components/Icon';

	export let active = false;
	export let disabled: boolean;
	export let icon: string;
	export let label: string;
</script>

<Tooltip.Root>
	<Tooltip.Trigger asChild let:builder>
		<button
			class="h-12 w-full grid-center outline-none bg-transparent border border-transparent text-lesser dark:text-lesser-light focus:(border-summit-light dark:border-summit) hover:(text-button dark:text-button-light)"
			data-active={active ? active : undefined}
			data-disabled={disabled ? disabled : undefined}
			{disabled}
			type="button"
			use:builder.action
			{...builder}
			on:click
		>
			<Icon.Boxicon {icon} size="small" />
		</button>
	</Tooltip.Trigger>
	<Tooltip.Content {label} />
</Tooltip.Root>

<style>
	button[data-active] {
		--uno: 'text-summit-light dark:text-summit';
	}

	button[data-disabled] {
		--uno: 'text-lesser/25';
	}
</style>