<script lang="ts">
	import { GEOReachEnumeration } from "@schema/article";
	import { Badge, Button, Collection, Image, Separator, Time, Text } from "@components";
	import { ButtonBookmark } from "@layout/site-button";
	import { Settings, Share } from "lucide-svelte";
	import { f } from "$lib";

	export let data;

	function handleShare() {
		navigator.share({
			title: data.article.title,
			text: data.article.title,
			url: window.location.href
		});
	}
</script>

<svelte:head>
	<title> {data.article.title} - LBP Noticias </title>
	<meta name="title" content={data.article.title} />
	<meta name="image" content={data.article.picture.image_url} />
	<meta property="og:title" content={data.article.title} />
	<meta property="og:description" content="Mira la noticia en LBP Noticias." />
	<meta property="og:image" content={data.article.picture.image_url} />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={data.article.title} />
	<meta name="twitter:description" content="Mira la noticia en LBP Noticias." />
	<meta name="twitter:image" content={data.article.picture.image_url} />
</svelte:head>

<div class="grid gap-12">
	<div class="grid gap-12 lg:grid-cols-12">
		<main class="lg:col-span-8">
			<div class="grid gap-16">
				<div class="px-4 sm:px-16 grid gap-4">
					<div class="grid gap-3">
						<Badge.Categories
							asLink
							geographic_reach={data.article.geographic_reach}
							topics={data.article.topics}
							size="sm"
						/>
						<header>
							<h1 class="heading heading--1">
								{data.article.title}
							</h1>
						</header>
					</div>
					<div class="flex items-center justify-between flex-wrap gap-y-4 gap-x-12">
						<div>
							<span class="text-sm">
								<span class="text-lesser">Por</span>
								<a href="/profile/{data.article.author.display_name}" class="link font-medium">
									{data.article.author.name}
								</a>
							</span>
							<Time
								variant="absolute"
								created_at={data.article.created_at}
								updated_at={data.article.updated_at}
							/>
						</div>
						<div class="button-collection">
							<Button.Rectangle height="h-10" text="Compartir" on:click={handleShare}/>
							<ButtonBookmark
								article_id={data.article.id}
								bind:is_bookmarked={data.article.is_bookmarked}
							/>
							{#if data.currentUser && data.currentUser.id === data.article.author.id}
								{@const href = data.article.draft
									? f("/dashboard/editor/{0}/article/start", data.article.draft.id)
									: f("/dashboard/editor/{0}/article/start?need-draft", data.article.id)}
								<Button.Square size="size-10" icon={Settings} label="Editar Artículo" {href} />
							{/if}
						</div>
					</div>
				</div>
				<Image.Figure picture={data.article.picture} />
				<div class="px-4 sm:px-16">
					<Text.Group>
						{@html data.article.content}
					</Text.Group>
				</div>
			</div>
		</main>
		<aside class="sm:px-16 lg:(px-0 col-span-4)">
			<Collection.Article variant="column" title="Reciente" articles={data.featured} />
		</aside>
	</div>
	<Separator />
	<Collection.Article variant="row-collection" articles={data.related}>
		<div slot="heading">
			<h2 class="heading heading--2">
				Más en <span class="font-black">{GEOReachEnumeration[data.article.geographic_reach]}</span>
			</h2>
			<Text.Paragraph>
				Mostrando <strong>{data.related.length}</strong> artículos.
			</Text.Paragraph>
		</div>
	</Collection.Article>
</div>
