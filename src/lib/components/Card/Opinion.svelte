<script lang="ts">
	import Time from "@components/Time.svelte";
	import { Badge } from "@components/Badge";
	import { Image } from "@components/Image";

	const placeholder: CardOpinion = {
		id: "1",
		title:
			"Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños, uno el 25 de julio y otro el 25 de octubre",
		picture: {
			image_url: "https://utfs.io/f/ce101a09-506c-483c-9b9d-fa3e2afe6b9b-v1n2p.jpeg",
			image_label:
				"Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños, uno el 25 de julio y otro el 25 de octubre",
			image_src: "WEB"
		},
		author: { name: "Luis Donaldo Ortiz García", display_name: "SnakeGuitar" },
		column: { id: "1", title: "Viernes Contemporáneo" },
		created_at: new Date("2024-07-24")
	};

	export let opinion = placeholder;
	export let size: "landing" | "large" | "medium" | "small";

	$: opinion ??= placeholder;
	$: ({ created_at, picture, title } = opinion);
	$: isPlaceholder = opinion.id === "1";
	$: href = isPlaceholder ? "/opinion" : "/opinion/" + opinion.id;
</script>

{#if size === "landing"}
<article class="grid items-center gap-8 md:(gap-4 grid-cols-2)">
	<div class="md:order-2">
			<Image.Figure {picture} captionless />
		</div>
		<div class="px-4 grid gap-4 md:(order-1 pr-6)">
			<div class="card-header">
				<Badge.Column size="sm" />
				<h3 class="heading heading--4 sm:(font-bold text-2xl) lg:text-3xl xl:text-4xl">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<div class="grid gap-2">
				<span class="text-sm">
					<span class="text-lesser">Por</span>
					<a href="/profile/{opinion.author.display_name}" class="link font-medium">
						{opinion.author.name}
					</a>
				</span>
				<Time variant="relative" {created_at} reading={9} />
			</div>
		</div>
	</article>
{/if}

{#if size === "large"}
	<article class="grid gap-8">
		<Image.Figure {picture} captionless />
		<div class="px-4 grid gap-4">
			<div class="card-header">
				<Badge.Column size="sm" />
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
				<Badge.Column />
				<h3 class="heading heading--4">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<div class="grid gap-2">
				<span class="text-sm">
					<span class="text-lesser">Por</span>
					<a href="/profile/{opinion.author.display_name}" class="link font-medium">
						{opinion.author.name}
					</a>
				</span>
				<Time variant="relative" {created_at} reading={9} />
			</div>
		</div>
	</article>
{/if}

{#if size === "small"}
	<article class="grid gap-8">
		<div class="px-4 grid gap-4">
			<div class="card-header">
				<Badge.Column />
				<h3 class="heading heading--4">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<div class="grid gap-2">
				<span class="text-sm">
					<span class="text-lesser">Por</span>
					<a href="/profile/{opinion.author.display_name}" class="link font-medium">
						{opinion.author.name}
					</a>
				</span>
				<Time variant="relative" {created_at} reading={9} />
			</div>
		</div>
	</article>
{/if}

<style>
	.card-header {
		--uno: "grid gap-2"
	}
</style>