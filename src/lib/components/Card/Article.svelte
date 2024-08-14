<script lang="ts">
	import Categories from "@components/Badge/Categories.svelte";
	import Time from "@components/Time.svelte";
	import { Image } from "@components/Image";

	const placeholder: CardArticle = {
		id: "1",
		number: 1,
		title: "El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso.",
		geographic_reach: "NATIONAL",
		picture: {
			image_url: "https://utfs.io/f/6843c429-5103-48ae-a99f-833082026e41-57p9e8.jpeg",
			image_label: "El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso.",
			image_src: "WEB",
		},
		topics: ["CRIME"],
		created_at: new Date("2024-07-24"),
	}

	export let article = placeholder;
	export let size: "landing" | "large" | "medium" | "small";
	
	$: article ??= placeholder;
	$: ({ created_at, geographic_reach, picture, title, topics } = article);
	$: isPlaceholder = article.id === "1";
	$: href = isPlaceholder ? "/article" : "/article/" + article.id;
</script>

{#if size === "landing"}
	<article class="grid items-center gap-8 md:(gap-4 grid-cols-2)">
		<Image.Figure {picture} captionless />
		<div class="px-4 grid gap-4 md:px-6">
			<div class="card-header">
				<Categories size="sm" {geographic_reach} {topics} />
				<h3 class="heading heading--4 sm:(font-bold text-2xl) lg:text-3xl xl:text-4xl">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<Time variant="relative" {created_at} reading={5} />
		</div>
	</article>
{/if}

{#if size === "large"}
	<article class="grid gap-8">
		<Image.Figure {picture} captionless />
		<div class="px-4 grid gap-4">
			<div class="card-header">
				<Categories size="xs" {geographic_reach} {topics} />
				<h3 class="heading heading--4 sm:(font-bold text-2xl)">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<Time variant="relative" {created_at} reading={4} />
		</div>
	</article>
{/if}

{#if size === "medium"}
	<article class="grid gap-8">
		<Image.Figure {picture} captionless />
		<div class="px-4 grid gap-4">
			<div class="card-header">
				<Categories {geographic_reach} {topics} />
				<h3 class="heading heading--4">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<Time variant="relative" {created_at} reading={3} />
		</div>
	</article>
{/if}

{#if size === "small"}
	<article class="grid gap-8">
		<div class="px-4 grid gap-4">
			<div class="card-header">
				<Categories {geographic_reach} {topics} />
				<h3 class="heading">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<Time variant="relative" {created_at} reading={3} />
		</div>
	</article>
{/if}

<style>
	.card-header {
		--uno: "grid gap-2"
	}
</style>