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
	export let variant: "card" | "large" | "medium" | "small" | "search";
</script>

{#if variant === "card"}
	<article>
		<header>
			<div class="flex flex-col-reverse">
				<h2 class="text-lg tracking-tight leading-tight font-bold font-lato">
					<a class="text-black hover:text-blue-600" href="/article/{article.id}">
						{article.title}
					</a>
				</h2>
				<time
					class="text-neutral-600 text-xs font-medium"
					datetime={article.created_at.toISOString()}
				>
					{formatter.format(article.created_at)}
				</time>
				<img
					class="mb-1.75 w-full aspect-ratio-auto object-cover object-center rounded-0.75"
					src={article.image_url}
					alt={article.image_description}
				/>
			</div>
		</header>
	</article>
{/if}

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

{#if variant === "search"}
	{@const brief = article.content.split(".")[0] + "."}
	<article class="flex flex-col items-center gap-3 sm:(grid grid-cols-12)">
		<img
			class="aspect-ration-video rounded-0.75 sm:(col-span-5 sm:w-80) md:col-span-4"
			src={article.image_url}
			alt={article.image_description}
		/>
		<div class="sm:col-span-7 md:col-span-8">
			<h3 class="leading-tight text-black font-roboto font-bold lg:text-xl">
				<a href="/article/{article.id}">
					{article.title}
				</a>
			</h3>
			<time
				class="text-neutral-600 text-xs font-medium"
				datetime={article.created_at.toISOString()}
			>
				{formatter.format(article.created_at)}
			</time>
			<p class="text-sm font-lora whitespace-pre-wrap lg:(mt-3 text-normal)">{brief}</p>
		</div>
	</article>
{/if}
