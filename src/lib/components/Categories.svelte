<script lang="ts">
	import type { GEOReach, Topic } from "@interfaces";
	import { GEOReachEnumeration, TopicEnumeration } from "@schema/article";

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
			{#each topics as topic}
				<span class="category category--topic {bigger ? 'text-sm' : 'text-xs'}">
					{TopicEnumeration[topic]}
				</span>
			{/each}
		{/if}
	</div>
{/if}
