<script lang="ts">
	import Paragraph from "$lib/components/Text/Paragraph.svelte"
	import { Tooltip } from 'bits-ui';

	export let active = false;
  export let disabled = false;
	export let href = '';
	export let variant: 'square' | 'lesser' | 'main' | 'square-main' | "editor-toggle";
	export let icon = '';
	export let size: 'size-12' | 'size-10' | 'h-12' | 'h-10';
	export let type: 'button' | 'submit' = 'button';
	export let tooltip = "";

	const sizeAmount = size.substring(size.indexOf('-') + 1);
</script>

<Tooltip.Root>
	<Tooltip.Trigger asChild let:builder>
		{#if variant === 'square'}
			<!-- svelte-ignore a11y-no-static-element-interactions -->
			<svelte:element
				this={href ? 'a' : 'button'}
				{href}
				class="button button-square-{sizeAmount} text-lesser-light dark:text-lesser focus:(text-summit-light dark:text-summit) hover:(text-summit-light dark:text-summit) cursor-pointer"
				{type}
				on:click
				use:builder.action
				{...builder}
			>
				<i class="bx {icon} {size === 'size-10' ? 'text-2xl' : 'text-3xl'}"></i>
			</svelte:element>
		{/if}

		{#if variant === 'square-main'}
			<!-- svelte-ignore a11y-no-static-element-interactions -->
			<svelte:element
				this={href ? 'a' : 'button'}
				{href}
				class="button-square-{sizeAmount} bg-summit-light dark:bg-summit text-ground-light dark:text-ground"
				{type}
				on:click
				use:builder.action
				{...builder}
			>
				<i class="bx {icon} {size === 'size-10' ? 'text-2xl' : 'text-3xl'}"></i>
			</svelte:element>
		{/if}

		{#if variant === 'main'}
			<button
				class="{size} px-8 grid place-content-center bg-summit-light dark:bg-summit uppercase font-medium text-lg text-ground-light dark:text-ground tracking-widest"
				{type}
				on:click
				use:builder.action
				{...builder}
			>
				<slot />
			</button>
		{/if}

		{#if variant === "editor-toggle"}
			<button
				class="button button-square-10 text-lesser dark:text-lesser-light hover:(text-button dark:text-button-light) cursor-pointer"
				data-active={active ? active : undefined}
				data-disabled={disabled ? disabled : undefined}
				{disabled}
				type="button"
				on:click
				use:builder.action
				{...builder}
			>
				<i class="bx {icon} text-2xl"></i>
			</button>
		{/if}

		<!-- ONLY USED IN THE UPLOAD/EDIT IMAGE FORM -->
		{#if variant === 'lesser'}
			<button
				class="{size} px-4 flex items-center outline-none bg-transparent border border-button-light dark:border-button font-general focus:(border-summit-light dark:border-summit)"
				{type}
				on:click
				use:builder.action
				{...builder}
			>
				<slot />
			</button>
		{/if}

		{#if $$slots.tooltip || tooltip}
			<Tooltip.Content class="z-20" sideOffset={8}>
				<div class="bg-milleu-light dark:bg-milleu">
					<Tooltip.Arrow class="border-l border-t border-button-light dark:border-button" />
				</div>
				<div
					class="py-2 px-4 flex items-center justify-center bg-milleu-light dark:bg-milleu border border-button-light dark:border-button font-general outline-none"
				>
					<slot name="tooltip">
						<Paragraph>{tooltip}</Paragraph>
					</slot>
				</div>
			</Tooltip.Content>
		{/if}
	</Tooltip.Trigger>
</Tooltip.Root>

<style>
  button[data-active] {
    --uno: "text-summit-light dark:text-summit";
  }

  button[data-disabled] {
    --uno: "text-disabled-light dark:text-disabled";
  }
</style>