<script lang="ts">
	import Article from "@components/Card/Article.svelte";

	export let articles: CardArticle[] = [];
	export let title = "";
	export let variant:
		| "column"
		| "landing"
		| "2-row-collection"
		| "row-collection"
		| "row-collection-small"
		| "column";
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
		<div class="grid gap-18">
			<Article size="medium" article={articles[0]} />
			<div class="grid gap-12">
				<Article size="small" article={articles[1]} />
				<Article size="small" article={articles[2]} />
				<Article size="small" article={articles[3]} />
				<Article size="small" article={articles[4]} />
			</div>
		</div>
	</section>
{/if}

{#if variant === "landing"}
	<section class="grid gap-9">
		<header class="px-4 sm:px-0">
			{#if $$slots.heading}
				<slot name="heading" />
			{:else}
				<h2 class="heading heading--2">{title}</h2>
			{/if}
		</header>
		<div class="grid gap-18">
			<div>
				<Article size="landing" article={articles[0]} />
			</div>
			<div class="card-row-collection">
				<Article size="medium" article={articles[1]} />
				<Article size="medium" article={articles[2]} />
				<Article size="medium" article={articles[3]} />
				<Article size="medium" article={articles[4]} />
			</div>
		</div>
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
		<div class="grid gap-18">
			<div class="card-collection-gap grid place-items-start md:grid-cols-2">
				<Article article={articles[0]} size="large" />
				<Article article={articles[1]} size="large" />
			</div>
			<div class="card-row-collection">
				<Article article={articles[2]} size="medium" />
				<Article article={articles[3]} size="medium" />
				<Article article={articles[4]} size="medium" />
				<Article article={articles[5]} size="medium" />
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
		<div class="card-row-collection" data-infinite-wrapper>
			{#if articles.length}
				{#each articles as article (article.id)}
					<Article size="medium" {article} />
				{/each}
			{:else}
				{#each { length: rows } as length}
					<Article size="medium" />
					<Article size="medium" />
					<Article size="medium" />
					<Article size="medium" />
				{/each}
			{/if}
		</div>
		{#if $$slots["infinite-scroll"]}
			<slot name="infinite-scroll" />
		{/if}
	</section>
{/if}

{#if variant === "row-collection-small"}
	<section class="grid gap-9">
		<header class="px-4 sm:px-0">
			{#if $$slots.heading}
				<slot name="heading" />
			{:else}
				<h2 class="heading heading--2">{title}</h2>
			{/if}
		</header>
		<div class="card-row-collection">
			<Article size="small" article={articles[0]} />
			<Article size="small" article={articles[1]} />
			<Article size="small" article={articles[2]} />
			<Article size="small" article={articles[3]} />
		</div>
	</section>
{/if}
