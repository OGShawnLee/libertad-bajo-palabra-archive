<script lang="ts">
	import type { GEOReach, Topic } from "@interfaces";
	import Categories from "@components/Categories.svelte";
	import Time from "@components/Time.svelte";
	import { Image } from "@components/Image";

	export let size: "landing" | "large" | "medium" | "small";
	export let geographic_reach: Nullish<GEOReach> = "NATIONAL";
	export let topics: Nullish<Topic[]> = ["CRIME"];

	const created_at = new Date("2024-07-24");
</script>

{#if size === "landing"}
	<article class="grid md:grid-cols-2 items-center gap-6">
		<Image.Figure captionless />
		<div class="px-4 grid gap-3">
			<div class="grid gap-1.5">
				<Categories bigger {geographic_reach} {topics} />
				<h3 class="heading heading--1 sm:text-2xl lg:text-3xl lg:text-4xl">
					<a href="/article" class="link">
						El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD.
						2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
					</a>
				</h3>
			</div>
			<Time variant="relative" {created_at} reading={5} />
		</div>
	</article>
{/if}

{#if size === "large"}
	<article class="grid gap-6">
		<Image.Figure captionless />
		<div class="px-4 grid gap-3">
			<div class="grid gap-1.5">
				<Categories bigger {geographic_reach} {topics} />
				<h3 class="heading heading--2">
					<a href="/article" class="link">
						El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD.
						2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
					</a>
				</h3>
			</div>
			<Time variant="relative" {created_at} reading={4} />
		</div>
	</article>
{/if}

{#if size === "medium"}
	<article class="grid gap-6">
		<Image.Figure captionless />
		<div class="px-4 grid gap-3">
			<div class="grid gap-1.5">
				<Categories {geographic_reach} {topics} />
				<h3 class="heading heading--4">
					<a href="/article" class="link">
						El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD.
						2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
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
					<a href="/article" class="link">
						El PRD pierde su registro a nivel nacional. 2012, el año que López Obrador dejó el PRD.
						2017 el año en que AMLO los llamó, pero ellos no le hicieron caso
					</a>
				</h3>
			</div>
			<Time variant="relative" {created_at} reading={3} />
		</div>
	</article>
{/if}
