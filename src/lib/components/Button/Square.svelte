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
