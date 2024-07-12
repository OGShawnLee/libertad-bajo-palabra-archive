<script lang="ts">
	export let variant: 'category' | "column" | 'geographic-reach';
	export let label: string;
	export let size: 'text-xs' | 'text-sm' | 'text-base' = 'text-base';

	const color = {
		"category": "text-marque-light dark:text-marque",
		"geographic-reach": "text-accent-light dark:text-accent",
		"column": "text-red-600 dark:text-red-400",
	}
</script>

{#if variant in color}
	<span
		class="uppercase {size} {color[variant]}"
		class:font-medium={size === 'text-base'}>{label}</span
	>
{/if}
