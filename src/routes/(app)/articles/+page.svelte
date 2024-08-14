<script lang="ts">
	import type { InfiniteEvent } from "svelte-infinite-loading";
	import { Collection, InfiniteScroll, Separator, Text } from "@components";
	import { useAPI } from "$lib/hooks";

	export let data;

	async function handleInfinite(event: InfiniteEvent) {
		const last = data.rest[data.rest.length - 1];
		const response = await useAPI("/api/articles", {
			index: last.number,
		});

		if (response.failed) return event.detail.error();
		data.rest = data.rest.concat(response.data.data);

		event.detail.loaded();
		if (response.data.complete) event.detail.complete();
	}
</script>

<svelte:head>
	<title>Avenida Principal - LBP Noticias</title>
</svelte:head>

<main class="grid gap-12">
	<Collection.Article variant="2-row-collection" articles={data.featured}>
		<h1 class="heading heading--1" slot="heading">Avenida Principal</h1>
	</Collection.Article>
	<Separator />
	<Collection.Article variant="row-collection" articles={data.rest}>
		<div slot="heading">
			<h2 class="heading heading--2">
				Más en <span class="font-black">Avenida Principal</span>
			</h2>
			<Text.Paragraph>
				Mostrando <strong>{data.rest.length}</strong> artículos.
			</Text.Paragraph>
		</div>
    <InfiniteScroll slot="infinite-scroll" on:infinite={handleInfinite} />
	</Collection.Article>
</main>
