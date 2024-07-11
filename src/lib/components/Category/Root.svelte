<script lang="ts">
	export let variant: 'category' | 'geographic-reach';
	export let label: string;
	export let size: 'text-sm' | 'text-base' = 'text-base';
</script>

{#if variant === 'geographic-reach'}
	<span
		class="uppercase {size} text-accent-light dark:text-accent"
		class:font-medium={size === 'text-base'}>{label}</span
	>
{/if}

{#if variant === 'category'}
	<span
		class="uppercase {size} text-marque-light dark:text-marque"
		class:font-medium={size === 'text-base'}>{label}</span
	>
{/if}
