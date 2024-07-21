<script lang="ts">
	import type { GEOReach, Topic } from '$lib/interfaces';
	import { GEOReachEnumeration, TopicEnumeration } from '$lib/schema/article';
	import Container from './Group.svelte';

	export let reach: GEOReach | null = null;
	export let topics: Topic[] | null = null;
	export let bigger = false;
	export let loading = false;

	const font = bigger ? 'font-medium text-base' : 'text-sm';
</script>

{#if loading}
	<Container>
		<div class="h-2.5 w-10 bg-accent-light/35 dark:bg-accent/35"></div>
		<div class="h-2.5 w-10 bg-marque-light/35 dark:bg-marque/35"></div>
	</Container>
{:else if reach && topics}
	{@const reachLabel = GEOReachEnumeration[reach]}
	{@const topicLabels = topics.map((topic) => TopicEnumeration[topic])}
	<Container>
		<span class="uppercase font-khand text-accent-light dark:text-accent {font}">
			{reachLabel}
		</span>
		{#each topicLabels as topicLabel (topicLabel)}
			<span class="uppercase font-khand text-marque-light dark:text-marque {font}">
				{topicLabel}
			</span>
		{/each}
	</Container>
{/if}
