<script lang="ts">
	import Card from "./Root.svelte";

	export let articles: UIArticle[] | undefined = undefined;
	export let title: string;
	export let variant: "landing" | "2-row-collection" | "row-collection" | "column";
	export let rows = 1;
</script>

{#if variant === "landing"}
	<section class="grid gap-12">
		<h2 class="sr-only">{title}</h2>
		<div>
			<Card size="landing" />
		</div>
		<div class="card-row-collection">
			<Card size="medium" />
			<Card size="medium" />
			<Card size="medium" />
			<Card size="medium" />
		</div>
	</section>
{/if}

{#if variant === "2-row-collection"}
	<section class="grid gap-8">
		<header class="px-4 sm:px-0">
			<h2 class="heading heading--2">{title}</h2>
		</header>
		<div class="grid gap-12">
			<div class="card-collection-gap grid md:grid-cols-2">
				<Card size="large" />
				<Card size="large" />
			</div>
			<div class="card-row-collection">
				<Card size="medium" />
				<Card size="medium" />
				<Card size="medium" />
				<Card size="medium" />
			</div>
		</div>
	</section>
{/if}

{#if variant === "row-collection"}
	<section class="grid gap-8">
		<header class="px-4 sm:px-0">
			<h2 class="heading heading--2">{title}</h2>
		</header>
		<div class="card-row-collection">
			{#if articles}
				{#each articles as article}
					<Card size="medium" {article} />
				{/each}
			{:else}
				{#each { length: rows } as length}
					<Card size="medium" />
					<Card size="medium" />
					<Card size="medium" />
					<Card size="medium" />
				{/each}
			{/if}
		</div>
	</section>
{/if}
