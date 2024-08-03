<script lang="ts">
	import Card from "./Root.svelte";

	export let articles: UIArticle[] = [];
	export let title = "";
	export let variant: "column" | "landing" | "2-row-collection" | "row-collection" | "column";
	export let rows = 1;
</script>

{#if variant === "column"}
	<section class="grid gap-8">
		<header class="px-4 sm:px-0">
			{#if $$slots.heading}
				<slot name="heading" />
			{:else}
				<h2 class="heading heading--2">{title}</h2>
			{/if}
		</header>
		<Card size="medium" article={articles[0]} />
		<div class="grid gap-8">
			<Card size="small" article={articles[1]} />
			<Card size="small" article={articles[2]} />
			<Card size="small" article={articles[3]} />
			<Card size="small" article={articles[4]} />
		</div>
	</section>
{/if}

{#if variant === "landing"}
	<section class="grid gap-12">
		<h2 class="sr-only">{title}</h2>
		<div>
			<Card size="landing" article={articles[0]} />
		</div>
		<div class="card-row-collection">
			<Card size="medium" article={articles[1]} />
			<Card size="medium" article={articles[2]} />
			<Card size="medium" article={articles[3]} />
			<Card size="medium" article={articles[4]} />
		</div>
	</section>
{/if}

{#if variant === "2-row-collection"}
	<section class="grid gap-8">
		<header class="px-4 sm:px-0">
			{#if $$slots.heading}
				<slot name="heading" />
			{:else}
				<h2 class="heading heading--2">{title}</h2>
			{/if}
		</header>
		<div class="grid gap-12">
			<div class="card-collection-gap grid place-items-start md:grid-cols-2">
				<Card article={articles[0]} size="large" />
				<Card article={articles[1]} size="large" />
			</div>
			<div class="card-row-collection">
				<Card article={articles[2]} size="medium" />
				<Card article={articles[3]} size="medium" />
				<Card article={articles[4]} size="medium" />
				<Card article={articles[5]} size="medium" />
			</div>
		</div>
	</section>
{/if}

{#if variant === "row-collection"}
	<section class="grid gap-8">
		<header class="px-4 sm:px-0">
			{#if $$slots.heading}
				<slot name="heading" />
			{:else}
				<h2 class="heading heading--2">{title}</h2>
			{/if}
		</header>
		<div class="card-row-collection">
			{#if articles.length}
				{#each articles as article (article.id)}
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
