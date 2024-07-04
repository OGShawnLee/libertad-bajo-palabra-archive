<script lang="ts" generics="T extends 'geo-reach' | 'category'">
	import type { GEOReach, Topic } from '$lib/interfaces';
	import { GEOReachLabel, TopicLabel } from '$lib/schema';

	export let as: 'a' | 'span' = 'span';
	export let variant: T;
	export let size: 'big' | 'small';
	export let value: T extends 'geo-reach' ? GEOReach : Topic;

	const fontSize = size === 'big' ? 'text-sm' : 'text-xs';
</script>

{#if variant === 'geo-reach'}
	<svelte:element
		this={as}
		class="uppercase font-medium text-accent-light dark:text-accent {fontSize}"
		href={as === 'a' ? '/articles/' + value.toLowerCase() : undefined}
	>
		{GEOReachLabel[value]}
	</svelte:element>
{/if}

{#if variant === 'category'}
	<svelte:element
		this={as}
		class="uppercase font-medium text-main-light dark:text-main {fontSize}"
		href={as === 'a' ? '/articles/' + value.toLowerCase() : undefined}
	>
		{TopicLabel[value]}
	</svelte:element>
{/if}
