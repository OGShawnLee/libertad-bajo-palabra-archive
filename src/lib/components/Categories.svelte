<script lang="ts">
	import type { GEOReach, Topic } from "@interfaces";
	import { GEOReachEnumeration, TopicEnumeration } from "@schema/article";

	export let asLink = false;
	export let bigger = false;
	export let geographic_reach: Nullish<GEOReach> = "NATIONAL";
	export let topics: Nullish<Topic[]> = ["CRIME"];
</script>

{#if geographic_reach || topics}
	<div class="flex gap-2">
		{#if geographic_reach}
			<span class="category category--reach {bigger ? 'text-sm' : 'text-xs'}">
				{GEOReachEnumeration[geographic_reach]}
			</span>
		{/if}
		{#if topics}
			{#if asLink}
				{#each topics as topic (topic)}
					<a href="/articles/{topic.toLowerCase()}" class="category category--topic {bigger ? 'text-sm' : 'text-xs'}">
						{TopicEnumeration[topic]}
					</a>
				{/each}
			{:else}
				{#each topics as topic (topic)}
					<span class="category category--topic {bigger ? 'text-sm' : 'text-xs'}">
						{TopicEnumeration[topic]}
					</span>
				{/each}
			{/if}
		{/if}
	</div>
{/if}
