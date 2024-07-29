<script lang="ts">
	import type { Builder } from 'bits-ui';
	import { Tooltip } from '@components/Tooltip';
	import { builderActions, getAttrs } from 'bits-ui';

	export let size: 'size-10' | 'size-12';
	export let href = '';
	export let icon: IconProp | undefined = undefined;
	export let label: string;
	export let main = false;
	export let type: "button" | "submit" = "button";
	export let builders: Builder[] = [];
</script>

<Tooltip.Root>
	<Tooltip.Trigger asChild let:builder>
		{#if href}
			<a
				{href}
				class="{main ? 'button-main' : 'button-side'} grid-center {size}"
				class:min-w-10={size === 'size-10'}
				class:min-w-12={size === 'size-12'}
				use:builder.action
				use:builderActions={{ builders }}
				{...getAttrs(builders)}
				{...builder}
				aria-label={label}
			>
					<slot>
						<svelte:component this={icon} />
					</slot>
			</a>
		{:else}
			<button
				class="{main ? 'button-main' : 'button-side'} grid-center {size}"
				class:min-w-10={size === 'size-10'}
				class:min-w-12={size === 'size-12'}
				use:builder.action
				use:builderActions={{ builders }}
				{...getAttrs(builders)}
				{...builder}
				aria-label={label}
				on:click
				{type}
			>
					<slot>
						<svelte:component this={icon} />
					</slot>
			</button>
		{/if}
	</Tooltip.Trigger>
	<Tooltip.Content {label} />
</Tooltip.Root>
