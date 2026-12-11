<script lang="ts">
	import type { GEOReach, Topic } from "@interfaces";
	import { GEOReachEnumeration, TopicEnumeration } from "@schema/article";

	export let asLink = false;
	export let asSkeleton = false;
	export let size: "xs" | "sm" = "xs";
	export let geographic_reach: Nullish<GEOReach> = "NATIONAL";
	export let topics: Nullish<Topic[]> = ["CRIME"];
</script>

{#if asSkeleton}
	<div class="badge-categories flex-wrap gap-y-1">
		<div class="h-3 w-10 bg-accent-light/35 dark:bg-accent/35"></div>
		<div class="h-3 w-10 bg-marque-light/35 dark:bg-marque/35"></div>
		<div class="h-3 w-10 bg-marque-light/35 dark:bg-marque/35"></div>
	</div>
{:else if geographic_reach || topics}
	<div class="badge-categories flex-wrap gap-y-1">
		{#if geographic_reach}
			<svelte:element
				this={asLink ? "a" : "span"}
				class="badge badge--reach"
				href={asLink ? "/articles/region/" + geographic_reach.toLowerCase() : undefined}
				data-size={size}
			>
				{GEOReachEnumeration[geographic_reach]}
			</svelte:element>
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
