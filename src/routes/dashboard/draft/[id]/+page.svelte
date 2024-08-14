<script>
	import { Badge, Button, Card, Collection, Image, Time, Separator, Text } from "@components";
	import { Bookmark, Settings, Share } from "lucide-svelte";

	export let data;
</script>

<svelte:head>
	<title>
		{data.draft.title} - LBP Noticias
	</title>
</svelte:head>

<div class="grid gap-12">
	<div class="grid gap-12 lg:grid-cols-12">
		<main class="lg:col-span-8">
			<div class="grid gap-16">
				<div class="px-4 sm:px-16 grid gap-4">
					<div class="grid gap-3">
						{#if data.draft.column}
							<Badge.Column asLink size="sm" column={data.draft.column} />
						{:else}
							<Badge.Categories
								geographic_reach={data.draft.geographic_reach}
								topics={data.draft.topics}
							/>
						{/if}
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
								label="Editar {data.draft.column ? "Opinión" : "Artículo"}"
								href="/dashboard/editor/{data.draft.id}/{data.draft.column ? "opinion" : "article"}/start"
							/>
						</div>
					</div>
				</div>
				<Image.Figure picture={data.draft.picture} />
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
				<Card.Article size="medium" />
				<div class="grid gap-8">
					<Card.Article size="small" />
					<Card.Article size="small" />
					<Card.Article size="small" />
					<Card.Article size="small" />
				</div>
			</section>
		</aside>
	</div>
	<Separator />
	<Collection.Article variant="row-collection" title="Relacionados" rows={2} />
</div>
