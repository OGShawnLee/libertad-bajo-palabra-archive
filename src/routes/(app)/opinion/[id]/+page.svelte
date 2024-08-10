<script>
	import { Badge, Button, Collection, Image, Text, Time } from "@components";
	import { ButtonBookmark } from "@layout/site-button";
	import { Settings, Share } from "lucide-svelte";
	import { f } from "$lib";

	export let data;
</script>

<svelte:head>
	<title>
		{data.opinion.title} - LBP Noticias
	</title>
</svelte:head>

<div class="grid gap-24">
	<div class="grid gap-12 lg:grid-cols-12">
		<main class="lg:col-span-8">
			<div class="grid gap-16">
				<div class="px-4 sm:px-16 grid gap-4">
					<div class="grid gap-1.5">
						<Badge.Column size="sm" column={data.opinion.column} asLink />
						<header>
							<h1 class="heading heading--1">
								{data.opinion.title}
							</h1>
						</header>
					</div>
					<div class="flex items-center justify-between flex-wrap gap-y-4 gap-x-12">
						<div>
							<span class="text-sm">
								Por
								<a href="/profile/{data.opinion.author.display_name}" class="link font-medium"
									>{data.opinion.author.name}</a
								>
							</span>
							<Time
								variant="absolute"
								created_at={data.opinion.created_at}
								updated_at={data.opinion.updated_at}
							/>
						</div>
						<div class="button-collection">
							<ButtonBookmark article_id={data.opinion.id} bind:is_bookmarked={data.opinion.is_bookmarked} />
							<Button.Square size="size-10" icon={Share} label="Compartir" />
							{#if data.currentUser && data.currentUser.id === data.opinion.author.id}
								{@const href = data.opinion.draft
									? f("/dashboard/editor/{0}/opinion/start", data.opinion.draft.id)
									: f("/dashboard/editor/{0}/opinion/start?need-draft", data.opinion.id)}
								<Button.Square size="size-10" icon={Settings} label="Editar Opinión" {href} />
							{/if}
						</div>
					</div>
				</div>
				<Image.Figure picture={data.opinion.picture} />
				<div class="px-4 sm:px-16">
					<Text.Group>
						{@html data.opinion.content}
					</Text.Group>
				</div>
			</div>
		</main>
		<aside class="sm:px-16 lg:(px-0 col-span-4)">
			<Collection.Opinion variant="column" title="Reciente" opinions={data.featured}>
				<div slot="heading">
					<h2 class="heading heading--2">
						Más en
						<br />
						<span class="font-black">{data.opinion.column.title}</span>
					</h2>
				</div>
			</Collection.Opinion>
		</aside>
	</div>
	<Collection.Opinion variant="row-collection" title="Relacionados" rows={2} />
</div>
