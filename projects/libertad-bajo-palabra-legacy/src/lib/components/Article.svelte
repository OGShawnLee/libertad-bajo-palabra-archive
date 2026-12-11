<script lang="ts">
	import type { Article } from '$lib/interfaces';
	import Tag from '$lib/components/Tag.svelte';
	import Time from '$lib/components/Time.svelte';
	import { CalendarPlus } from 'lucide-svelte';

	export let article: Omit<Article, 'image_key'>;
	export let variant: 'large' | 'medium' | 'small' | 'smallest';
</script>

{#if variant === 'large'}
	<article class="flex flex-col gap-4">
		<img class="rounded-lg" src={article.image_url} alt={article.image_description} />
		<header class="px-4">
			<div class="tag-container">
				<Tag variant="geo-reach" size="big" value={article.geographic_reach} />
				{#each article.topics as category (category)}
					<Tag variant="category" size="big" value={category} />
				{/each}
			</div>
			<h2 class="font-bold text-top-light dark:text-top text-2xl lg:text-4xl">
				<a class="link-darker" href="/article/{article.id}">
					{article.title}
				</a>
			</h2>
			<div class="mt-2">
				<Time time={article.created_at} icon={CalendarPlus} small />
			</div>
		</header>
	</article>
{/if}

{#if variant === 'medium'}
	<article class="flex flex-col gap-4">
		<img class="rounded-lg" src={article.image_url} alt={article.image_description} />
		<div class="grid gap-2">
			<header class="px-4">
				<div class="tag-container">
				<Tag variant="geo-reach" size="small" value={article.geographic_reach} />
				{#each article.topics as category (category)}
					<Tag variant="category" size="small" value={category} />
				{/each}
			</div>
			<h2 class="font-bold text-top-light dark:text-top text-2xl md:text-lg">
				<a class="link-darker" href="/article/{article.id}">
					{article.title}
				</a>
			</h2>
		</header>
		<div class="px-4">
			<Time time={article.created_at} icon={CalendarPlus} small />
		</div>
	</div>
	</article>
{/if}

{#if variant === 'small'}
	<article class="flex flex-col gap-4">
		<img class="rounded-lg" src={article.image_url} alt={article.image_description} />
		<header class="px-4">
			<div class="tag-container">
				<Tag variant="geo-reach" size="small" value={article.geographic_reach} />
				{#each article.topics as category (category)}
					<Tag variant="category" size="small" value={category} />
				{/each}
			</div>
			<h2 class="font-bold text-top-light dark:text-top md:text-lg">
				<a class="link-darker" href="/article/{article.id}">
					{article.title}
				</a>
			</h2>
		</header>
	</article>
{/if}

{#if variant === 'smallest'}
	<article class="flex flex-col gap-4">
		<header class="px-4">
			<div class="tag-container">
				<Tag variant="geo-reach" size="small" value={article.geographic_reach} />
				{#each article.topics as category (category)}
					<Tag variant="category" size="small" value={category} />
				{/each}
			</div>
			<h2 class="font-bold text-top-light dark:text-top">
				<a class="link-darker" href="/article/{article.id}">
					{article.title}
				</a>
			</h2>
		</header>
	</article>
{/if}

<style>
	img {
		aspect-ratio: 3 / 2;
	}
</style>
