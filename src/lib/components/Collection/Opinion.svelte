<script lang="ts">
	import Opinion from "@components/Card/Opinion.svelte";

	export let opinions: CardOpinion[] = [];
	export let title = "";
	export let variant: "column" | "landing" | "2-row-collection" | "row-collection" | "column";
	export let rows = 1;
</script>

{#if variant === "column"}
	<section class="grid gap-9">
		<header class="px-4 sm:px-0">
			{#if $$slots.heading}
				<slot name="heading" />
			{:else}
				<h2 class="heading heading--2">{title}</h2>
			{/if}
		</header>
		<div class="grid gap-16">
			<Opinion size="medium" opinion={opinions[0]} />
			<div class="grid gap-12">
				<Opinion size="small" opinion={opinions[1]} />
				<Opinion size="small" opinion={opinions[2]} />
				<Opinion size="small" opinion={opinions[3]} />
				<Opinion size="small" opinion={opinions[4]} />
			</div>
		</div>
	</section>
{/if}

{#if variant === "landing"}
	<section class="grid gap-9">
		<header class="px-4">
			<h2 class="heading heading--2">{title}</h2>
		</header>
		<grid class="grid gap-16">
			<div>
				<Opinion size="landing" opinion={opinions[0]} />
			</div>
			<div class="card-row-collection">
				<Opinion size="medium" opinion={opinions[1]} />
				<Opinion size="medium" opinion={opinions[2]} />
				<Opinion size="medium" opinion={opinions[3]} />
				<Opinion size="medium" opinion={opinions[4]} />
			</div>
		</grid>
	</section>
{/if}

{#if variant === "2-row-collection"}
	<section class="grid gap-9">
		<header class="px-4 sm:px-0">
			{#if $$slots.heading}
				<slot name="heading" />
			{:else}
				<h2 class="heading heading--2">{title}</h2>
			{/if}
		</header>
		<div class="grid gap-16">
			<div class="card-collection-gap grid place-items-start md:grid-cols-2">
				<Opinion opinion={opinions[0]} size="large" />
				<Opinion opinion={opinions[1]} size="large" />
			</div>
			<div class="card-row-collection">
				<Opinion opinion={opinions[2]} size="medium" />
				<Opinion opinion={opinions[3]} size="medium" />
				<Opinion opinion={opinions[4]} size="medium" />
				<Opinion opinion={opinions[5]} size="medium" />
			</div>
		</div>
	</section>
{/if}

{#if variant === "row-collection"}
	<section class="grid gap-9">
		<header class="px-4 sm:px-0">
			{#if $$slots.heading}
				<slot name="heading" />
			{:else}
				<h2 class="heading heading--2">{title}</h2>
			{/if}
		</header>
		<div class="card-row-collection">
			{#if opinions.length}
				{#each opinions as opinion (opinion.id)}
					<Opinion size="medium" {opinion} />
				{/each}
			{:else}
				{#each { length: rows } as length}
					<Opinion size="medium" />
					<Opinion size="medium" />
					<Opinion size="medium" />
					<Opinion size="medium" />
				{/each}
			{/if}
		</div>
	</section>
{/if}
