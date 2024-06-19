<script lang="ts">
	import { formatter } from "$lib";

	interface Article {
		id: string;
		title: string;
		content: string;
		image_url: string;
		image_description: string;
		created_at: Date;
	}

	export let article: Article;
	export let variant: "large" | "medium" | "small";
</script>

{#if variant === "large"}
	{@const brief = article.content.split(".")[0] + "."}
	<article class="flex flex-col gap-3">
		<img class="rounded-0.75" src={article.image_url} alt={article.image_description} />
		<header>
			<h2
				class="mb-1.25 text-2xl font-bold tracking-tighter leading-tight sm:leading-6 md:leading-tight"
			>
				<a class="text-black hover:text-blue-600" href="/article/{article.id}">
					{article.title}
				</a>
			</h2>
			<time
				class="text-neutral-600 text-sm font-medium"
				datetime={article.created_at.toISOString()}
			>
				{formatter.format(article.created_at)}
			</time>
		</header>
		<p class="text-black font-lora whitespace-pre-wrap sm:text-sm md:text-normal">{brief}</p>
	</article>
{/if}

{#if variant === "medium"}
	<article class="flex flex-col gap-3">
		<div class="flex flex-col gap-3">
			<img class="rounded-0.75" src={article.image_url} alt={article.image_description} />
			<h3 class="text-lg sm:text-sm font-bold tracking-tighter leading-tight">
				<a class="text-black hover:text-blue-600" href="/article/{article.id}">
					{article.title}
				</a>
			</h3>
		</div>
	</article>
{/if}

{#if variant === "small"}
	<article class="flex flex-col gap-3">
		<img class="rounded-0.75 sm:hidden" src={article.image_url} alt={article.image_description} />
		<h3 class="text-lg sm:text-xs lg:text-sm font-semibold tracking-tighter leading-tight">
			<a class="text-black hover:text-blue-600" href="/article/{article.id}">
				{article.title}
			</a>
		</h3>
	</article>
{/if}
