<script lang="ts">
	import type { GEOReach, Topic } from "@interfaces";
	import { GEOReachEnumeration, TopicEnumeration } from "@schema/article";

	export let asLink = false;
	export let size: "xs" | "sm" = "xs";
	export let geographic_reach: Nullish<GEOReach> = "NATIONAL";
	export let topics: Nullish<Topic[]> = ["CRIME"];
</script>

{#if geographic_reach || topics}
	<div class="badge-categories flex-wrap gap-y-1">
		{#if geographic_reach}
			<span class="badge badge--reach" data-size={size}>
				{GEOReachEnumeration[geographic_reach]}
			</span>
		{/if}
		{#if topics}
			{#if asLink}
				{#each topics as topic (topic)}
					<a href="/articles/{topic.toLowerCase()}" class="badge badge--topic" data-size={size}>
						{TopicEnumeration[topic]}
					</a>
				{/each}
			{:else}
				{#each topics as topic (topic)}
					<span class="badge badge--topic" data-size={size}>
						{TopicEnumeration[topic]}
					</span>
				{/each}
			{/if}
		{/if}
	</div>
{/if}
