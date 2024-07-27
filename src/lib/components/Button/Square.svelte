<script lang="ts">
	import type { ComponentType } from 'svelte';
	import type { Icon } from 'lucide-svelte';
	import { Tooltip } from '@components/Tooltip';

	export let size: 'size-10' | 'size-12';
	export let href = '';
	export let icon: ComponentType<Icon>;
	export let label: string;
</script>

<Tooltip.Root>
	<Tooltip.Trigger asChild let:builder>
		{#if href}
			<a
				{href}
				class="button grid-center {size}"
				use:builder.action
				{...builder}
				aria-label={label}
			>
				<svelte:component this={icon} />
			</a>
		{:else}
			<button
				class="button grid-center {size}"
				use:builder.action
				{...builder}
				aria-label={label}
				on:click
			>
				<svelte:component this={icon} />
			</button>
		{/if}
	</Tooltip.Trigger>
	<Tooltip.Content {label} />
</Tooltip.Root>
<!-- 
<script lang="ts">
	import Content from './Tooltip.svelte';
	import type { Builder } from 'bits-ui';
	import { Tooltip, builderActions, getAttrs } from 'bits-ui';
	import { Icon } from '$lib/components/Icon';
	import { Paragraph } from '..';

	export let href = '';
	export let main = false;
	export let icon: string;
	export let size: '10' | '12';
	export let label = '';
	export let type: 'button' | 'submit' = 'button';
	export let builders: Builder[] = [];
</script>

<Tooltip.Root>
	<Tooltip.Trigger asChild let:builder>
		{#if href}
			<a
				class="button button-square-{size} {main ? 'button--main' : 'button--side'}"
				{href}
				use:builder.action
				use:builderActions={{ builders }}
				{...getAttrs(builders)}
				{...builder}
			>
				<Icon.Icon {icon} size={size === '10' ? 'text-2xl' : 'text-3xl'} />
			</a>
		{:else}
			<button
				class="button button-square-{size} {main ? 'button--main' : 'button--side'}"
				{type}
				use:builder.action
				use:builderActions={{ builders }}
				{...getAttrs(builders)}
				{...builder}
				on:click
			>
				<Icon.Icon {icon} size={size === '10' ? 'text-2xl' : 'text-3xl'} />
			</button>
		{/if}
	</Tooltip.Trigger>
	{#if $$slots.default || label}
		<Content {label}>
			<slot>
				<Paragraph nowrap>{label}</Paragraph>
			</slot>
		</Content>
	{/if}
</Tooltip.Root>

<style>
	.button--side {
		--uno: 'text-lesser-light dark:text-lesser focus:(text-summit-light dark:text-summit) hover:(text-summit-light dark:text-summit)';
	}
</style> -->
