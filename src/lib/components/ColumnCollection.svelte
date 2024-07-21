<script lang="ts">
	import H2 from './H2.svelte';
	import InfiniteLoading from "svelte-infinite-loading"
	import { Card } from './Card';
	import { Icon } from './Icon';

	export let variant: 'grid-3-4' | "4-columns"  | 'column' | 'row-collection';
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

	{#if variant === 'column'}
		<Card.Column variant="medium" />
		<div class="grid gap-2.5">
			<Card.Column variant="smallest" />
			<Card.Column variant="smallest" />
			<Card.Column variant="smallest" />
		</div>
	{/if}

	{#if variant === "4-columns"}
		<div class="article-collection place-items-start">
			<!-- WE WOULD USE THIS MANUALLY IN CONVINATION WITH OTHERS -->
			{#each ['Viernes Contemporaneo', 'Informe Rojo', 'Linea Caliente', 'Prosa Aprisa'] as column (column)}
				<section class="grid gap-5">
					<h3 class="sr-only">{column}</h3>
					<Card.Column variant="small" {column} />
					<div class="grid gap-2.5">
						<Card.Column variant="smallest" {column} />
					</div>
				</section>
			{/each}
		</div>
	{/if}

	{#if variant === 'grid-3-4'}
		<div class="grid gap-y-8 gap-x-4 xl:grid-cols-12">
			<div class="grid gap-8 xl:col-span-9">
				<Card.Column variant="large" />
				<Card.Column variant="large" />
				<Card.Column variant="large" />
			</div>
			<div class="grid gap-5 sm:grid-cols-2 xl:(col-span-3 grid-cols-none)">
				<Card.Column variant="smallest" />
				<Card.Column variant="smallest" />
				<Card.Column variant="smallest" />
				<Card.Column variant="smallest" />
			</div>
		</div>
	{/if}

	{#if variant === 'row-collection'}
		<div class="article-collection place-items-start">
			{#each { length: rows } as length}
				<Card.Column variant="small" />
				<Card.Column variant="small" />
				<Card.Column variant="small" />
				<Card.Column variant="small" />
			{/each}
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
					}, 2000);
				}}
			>
				<div class="article-collection" slot="spinner">
					<Card.Column variant="small" loading />
					<Card.Column variant="small" loading />
					<Card.Column variant="small" loading />
					<Card.Column variant="small" loading />
				</div>
				<div class="mt-5 flex items-center justify-center" slot="noMore">
					<Icon.Root>
						<Icon.Icon icon="bxs-ghost" />
						<p>No hay más entregas para mostrar.</p>
					</Icon.Root>
				</div>
			</InfiniteLoading>
		{/if}
	{/if}
</section>
