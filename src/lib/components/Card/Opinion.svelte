<script lang="ts">
	import Time from "@components/Time.svelte";
	import { Badge } from "@components/Badge";
	import { Image } from "@components/Image";

	const placeholder: CardOpinion = {
		id: "1",
		title:
			"Dorheny García Cayetano, qué mañosa. Tiene dos actas de nacimiento y dos cumpleaños, uno el 25 de julio y otro el 25 de octubre",
		picture: {
			image_url: "https://utfs.io/f/7ec16c2d-24b5-4d54-bea9-8049cc56011a-utk47a.jpeg",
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
	<article class="grid md:grid-cols-2 items-center gap-9">
		<div class="md:order-2">
			<Image.Figure {picture} captionless />
		</div>
		<div class="px-4 grid gap-7.5 md:order-1">
			<div class="grid gap-3">
				<Badge.Column size="sm" />
				<h3 class="heading heading--1 sm:text-2xl lg:text-3xl lg:text-4xl">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<div class="grid gap-3">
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
	<article class="grid gap-9">
		<Image.Figure {picture} captionless />
		<div class="px-4 grid gap-7.5">
			<div class="grid gap-3">
				<Badge.Column size="sm" />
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
	<article class="grid gap-9">
		<Image.Figure {picture} captionless />
		<div class="px-4 grid gap-7.5">
			<div class="grid gap-3">
				<Badge.Column />
				<h3 class="heading heading--4">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<div class="grid gap-3">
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
	<article class="grid gap-9">
		<div class="px-4 grid gap-7.5">
			<div class="grid gap-3">
				<Badge.Column />
				<h3 class="heading heading--4">
					<a {href} class="link">
						{title}
					</a>
				</h3>
			</div>
			<div class="grid gap-3">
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
