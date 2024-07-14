<script lang="ts">
	export let href = '';
	export let variant: 'square' | 'lesser' | 'main' | 'square-main';
	export let icon = '';
	export let size: 'size-12' | 'size-10' | 'h-12' | 'h-10';
	export let type: 'button' | 'submit' = 'button';

	const sizeAmount = size.substring(size.indexOf('-') + 1);
</script>

{#if variant === 'square'}
	<!-- svelte-ignore a11y-no-static-element-interactions -->
	<svelte:element
		this={href ? 'a' : 'button'}
		{href}
		class="button button-square-{sizeAmount} text-lesser-light dark:text-lesser focus:(text-summit-light dark:text-summit) hover:(text-summit-light dark:text-summit) cursor-pointer"
		{type}
		on:click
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
	>
		<i class="bx {icon} {size === 'size-10' ? 'text-2xl' : 'text-3xl'}"></i>
	</svelte:element>
{/if}

{#if variant === 'main'}
	<button
		class="{size} px-8 grid place-content-center bg-summit-light dark:bg-summit uppercase font-medium text-lg text-ground-light dark:text-ground tracking-widest"
		{type}
		on:click
	>
		<slot />
	</button>
{/if}

<!-- ONLY USED IN THE UPLOAD/EDIT IMAGE FORM -->
{#if variant === 'lesser'}
	<button
		class="{size} px-4 flex items-center outline-none bg-transparent border border-button-light dark:border-button font-general focus:(border-summit-light dark:border-summit)"
		{type}
		on:click
	>
		<slot />
	</button>
{/if}
