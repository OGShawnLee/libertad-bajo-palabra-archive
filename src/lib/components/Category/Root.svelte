<script lang="ts">
	export let variant: 'category' | 'column' | 'geographic-reach';
	export let label: string;
	export let size: 'text-xs' | 'text-sm' | 'text-base' | "text-2xl md:text-3xl" = 'text-base';
	export let href = '';

	const color = {
		category: 'text-marque-light dark:text-marque',
		'geographic-reach': 'text-accent-light dark:text-accent',
		column: 'text-column-light dark:text-column'
	};
	const islink = href != "";
</script>

{#if variant in color}
	<svelte:element
		this={islink ? "a" : "href"}
		class="uppercase font-khand {size} {color[variant]}"
		class:font-medium={size === 'text-base'}
		class:underline={islink}
		{href}
	>
		{label}
	</svelte:element>
{/if}
