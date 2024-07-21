<script lang="ts">
	export let column: string | null = null;
	export let href: string | null = null;
	export let loading = false;
	export let size: 'small' | 'medium' | 'large' = 'small';

	const font =
		size === 'small' ? 'text-sm' : size === 'medium' ? 'font-medium text-base' : 'text-2xl md:text-3xl';
</script>

{#if loading}
	<div class="h-3 w-36 bg-column-light/35 dark:bg-column/35"></div>
{:else if column}
	<svelte:element
		this={href ? 'a' : 'span'}
		class="uppercase font-khand text-column-light dark:text-column {font}"
    class:underline={href !== null}
		{href}
	>
		{column}
	</svelte:element>
{/if}
