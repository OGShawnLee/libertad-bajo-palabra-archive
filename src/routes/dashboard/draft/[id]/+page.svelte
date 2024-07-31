<script>
	import { Button, Categories, Card, Image, Time, Text } from "@components";
	import { Bookmark, Settings, Share } from "lucide-svelte";

	export let data;
</script>

<svelte:head>
	<title>
		{data.draft.title} - LBP Noticias
	</title>
</svelte:head>

<div class="grid gap-24">
	<div class="grid gap-12 lg:grid-cols-12">
		<main class="lg:col-span-8">
			<div class="grid gap-16">
				<div class="px-4 sm:px-16 grid gap-4">
					<div>
						<Categories
							geographic_reach={data.draft.geographic_reach}
							topics={data.draft.topics}
							bigger
						/>
						<header>
							<h1 class="heading heading--1">
								{data.draft.title}
							</h1>
						</header>
					</div>
					<div class="flex items-center justify-between flex-wrap gap-y-4 gap-x-12">
						<div>
							<span class="text-sm">
								Por
								<a href="/profile/{data.draft.author.display_name}" class="link font-medium">
									{data.draft.author.name}
								</a>
							</span>
							<Time
								variant="absolute"
								created_at={data.draft.created_at}
								updated_at={data.draft.updated_at}
							/>
						</div>
						<div class="button-collection">
							<Button.Square size="size-10" icon={Bookmark} label="Añadir a Marcadores" />
							<Button.Square size="size-10" icon={Share} label="Compartir" />
							<Button.Square
								size="size-10"
								icon={Settings}
								label="Editar Artículo"
								href="/dashboard/{data.draft.id}/editor/start"
							/>
						</div>
					</div>
				</div>
				<Image.Figure
					src={data.draft.image?.image_url}
					caption={data.draft.image?.image_label}
					source={data.draft.image?.image_src}
				/>
				<div class="px-4 sm:px-16">
					{#if data.draft.content}
						<Text.Group>
							{@html data.draft.content}
						</Text.Group>
					{/if}
				</div>
			</div>
		</main>
		<aside class="sm:px-16 lg:(px-0 col-span-4)">
			<section class="grid gap-8">
				<header class="px-4 sm:px-0">
					<h2 class="heading heading--2">Recomendados</h2>
				</header>
				<Card.Article.Root size="medium" />
				<div class="grid gap-8">
					<Card.Article.Root size="small" />
					<Card.Article.Root size="small" />
					<Card.Article.Root size="small" />
					<Card.Article.Root size="small" />
				</div>
			</section>
		</aside>
	</div>
	<Card.Article.Collection variant="row-collection" title="Relacionados" rows={2} />
</div>
