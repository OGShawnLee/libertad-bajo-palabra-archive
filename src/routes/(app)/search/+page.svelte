<script>
	import { Heading } from '$lib/components';
	import { SiteSearchInput } from '$lib/layout';
	import { Search } from 'lucide-svelte';

	export let data;
</script>

<svelte:head>
	<title>Libertad Bajo Palabra</title>
</svelte:head>

<section class="font-merry">
	<Heading>
		{#if data.term}
			Resultados para <b>{data.term}</b>
		{:else}
			Busqueda
		{/if}
	</Heading>
	<div class="w-full mx-auto mb-8 h-16 flex items-center">
		<SiteSearchInput term={data.term} />
	</div>
	<h2>Noticias</h2>
	<ul class="grid gap-12">
		{#each data.collection as { id, title, content, created_at }}
			<li>
				<section {id}>
					<h3 class="mb-1.75 text-3xl font-inter font-semibold">
						<a class="hover:underline" href="/news/{id}"> {title} </a>
					</h3>
					<time class="block mb-4.5 text-sm text-neutral-600 font-inter"> {created_at} </time>
					<p class="whitespace-pre-wrap">{content}</p>
				</section>
			</li>
		{/each}
	</ul>
</section>
