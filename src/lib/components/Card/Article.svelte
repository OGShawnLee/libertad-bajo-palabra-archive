<script lang="ts">
	import Categories from "@components/Badge/Categories.svelte";
	import Time from "@components/Time.svelte";
	import { Image } from "@components/Image";

	const placeholder: CardArticle = {
		id: "1",
		title: "El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD. 2017 el año en que AMLO los llamó, pero ellos no le hicieron caso.",
		geographic_reach: "NATIONAL",
		picture: {
			image_url: "https://utfs.io/f/12fbf779-8b0f-419b-a71f-6ec6249cd7a5-5aibtm.jpeg",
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
	<article class="grid md:grid-cols-2 items-center gap-6">
		<Image.Figure {picture} captionless />
		<div class="px-4 grid gap-3">
			<div class="grid gap-1.5">
				<Categories size="sm" {geographic_reach} {topics} />
				<h3 class="heading heading--1 sm:text-2xl lg:text-3xl lg:text-4xl">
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
	<article class="grid gap-6">
		<Image.Figure {picture} captionless />
		<div class="px-4 grid gap-3">
			<div class="grid gap-1.5">
				<Categories size="xs" {geographic_reach} {topics} />
				<h3 class="heading heading--2">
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
	<article class="grid gap-6">
		<Image.Figure {picture} captionless />
		<div class="px-4 grid gap-3">
			<div class="grid gap-1.5">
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
	<article class="grid gap-6">
		<div class="px-4 grid gap-3">
			<div class="grid gap-1.5">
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
