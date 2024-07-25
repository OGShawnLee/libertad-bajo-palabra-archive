<script lang="ts">
	import type { Article } from '@interfaces';
	import InfiniteLoading from 'svelte-infinite-loading';
	import H2 from '@components/H2.svelte';
	import { Card } from '@components/Card';
	import { Icon } from '@components/Icon';

	export let articles:
		| Omit<Article, 'author' | 'content' | 'draft' | 'image_key' | 'image_src' | 'is_featured'>[]
		| null = null;
	export let variant: 'landing-hero' | '2-3-grid' | '4-columns' | 'column' | 'row-collection';
	export let title = '';
	export let rows = 1;
	export let loading = false;
	export let count = 0;
</script>

<section class="grid gap-5">
	<header class="px-4 sm:px-0">
		{#if $$slots.heading}
			<slot name="heading" />
		{:else}
			<H2>
				<slot>{title}</slot>
			</H2>
		{/if}
	</header>

	{#if variant === 'landing-hero'}
		<div class="grid gap-5 lg:grid-cols-12">
			<div class="order-2 grid gap-5 md:grid-cols-2 lg:(order-1 col-span-3 grid-cols-1)">
				<Card.Article variant="medium" />
				<Card.Article variant="medium" />
			</div>
			<div class="order-1 lg:order-2 lg:col-span-6">
				<Card.Article variant="large" preview />
			</div>
			<div class="order-3 grid gap-5 md:grid-cols-2 lg:(order-3 col-span-3 grid-cols-1)">
				<Card.Article variant="medium" />
				<Card.Article variant="medium" />
			</div>
		</div>
	{/if}

	{#if variant === '2-3-grid'}
		<div class="grid gap-5 gap-y-10">
			<div class="grid gap-5 md:grid-cols-2">
				<Card.Article variant="large" />
				<Card.Article variant="large" />
			</div>
			<div class="grid gap-5 sm:grid-cols-3">
				<Card.Article variant="medium" />
				<Card.Article variant="medium" />
				<Card.Article variant="medium" />
			</div>
		</div>
	{/if}

	{#if variant === 'column'}
		<Card.Article variant="medium" />
		<div class="grid gap-2.5">
			<Card.Article variant="smallest" />
			<Card.Article variant="smallest" />
			<Card.Article variant="smallest" />
		</div>
	{/if}

	{#if variant === '4-columns'}
		<div class="article-collection place-items-start">
			<!-- WE WOULD USE THIS MANUALLY IN CONINATION WITH OTHERS -->
			{#each ['INTERNATIONAL', 'NATIONAL', 'STATAL', 'LOCAL'] as reach (reach)}
				<section class="grid gap-5">
					<h3 class="sr-only">{reach}</h3>
					<Card.Article variant="medium" article={{ geographic_reach: reach, topics: ['CRIME'] }} />
					<div class="grid gap-2.5">
						<Card.Article
							variant="smallest"
							article={{ geographic_reach: reach, topics: ['CRIME'] }}
						/>
						<Card.Article
							variant="smallest"
							article={{ geographic_reach: reach, topics: ['CRIME'] }}
						/>
						<Card.Article
							variant="smallest"
							article={{ geographic_reach: reach, topics: ['CRIME'] }}
						/>
					</div>
				</section>
			{/each}
		</div>
	{/if}

	{#if variant === 'row-collection'}
		<div class="article-collection place-items-start">
			{#if articles}
				{#each articles as article (article.id)}
					<Card.Article variant="medium" {article} />
				{/each}
			{:else}
				{#each { length: rows } as length}
					<Card.Article variant="medium" />
					<Card.Article variant="medium" />
					<Card.Article variant="medium" />
					<Card.Article variant="medium" />
				{/each}
			{/if}
		</div>
		{#if loading}
			<InfiniteLoading
				on:infinite={(event) => {
					if (count >= 80) {
						event.detail.loaded();
						event.detail.complete();
						return;
					}

					setTimeout(() => {
						rows += 1;
						count += 4;
						event.detail.loaded();
					}, 1500);
				}}
			>
				<div class="article-collection" slot="spinner">
					<Card.Article variant="medium" loading />
					<Card.Article variant="medium" loading />
					<Card.Article variant="medium" loading />
					<Card.Article variant="medium" loading />
				</div>
				<div class="mt-5 flex items-center justify-center" slot="noMore">
					<Icon.Root>
						<Icon.Icon icon="bxs-ghost" />
						<p>No hay más noticias para mostrar.</p>
					</Icon.Root>
				</div>
			</InfiniteLoading>
		{/if}
	{/if}
</section>
