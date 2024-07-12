<script lang="ts">
	import Column from './Column.svelte';
	import H2 from './H2.svelte';

	export let title = "";
	export let variant: 'grid-3-4' | 'column';
</script>

<section class="grid gap-5">
	<header>
		{#if $$slots.heading}
			<slot name="heading" />
		{:else}
			<H2>
				<slot>{title}</slot>
			</H2>
		{/if}
	</header>

	{#if variant === 'column'}
		<Column variant="medium-column" />
		<div class="grid gap-2.5">
			<Column variant="small" />
			<Column variant="small" />
			<Column variant="small" />
		</div>
	{/if}

	{#if variant === 'grid-3-4'}
		<div class="grid gap-8 xl:grid-cols-12">
			<div class="grid gap-8 xl:col-span-9">
				<Column variant="medium" />
				<Column variant="medium" />
				<Column variant="medium" />
			</div>
			<div class="grid gap-5 sm:grid-cols-2 xl:(col-span-3 grid-cols-none)">
				<Column variant="small" />
				<Column variant="small" />
				<Column variant="small" />
				<Column variant="small" />
			</div>
		</div>
	{/if}
</section>
