<script>
	import { Button, CardCollection, Category, H1, Image, Main, Text, Time } from '$lib/components';
	import { UserState } from '$lib/state';

	export let data;

	const user = UserState.getContext();
</script>

<svelte:head>
	<title>
		{data.article.title} - LBP Noticias
	</title>
</svelte:head>

<Main gap="gap-20">
	<div class="flex flex-col place-items-start gap-10 lg:(grid grid-cols-12)">
		<article class="col-span-8 grid gap-10">
			<div class="px-4">
				<!-- ARTICLE-TAGS -->
				<Category.Collection
					bigger
					reach={data.article.geographic_reach}
					topics={data.article.topics}
				/>
				<!-- ARTICLE-HEADING -->
				<header class="grid gap-4">
					<H1 variant="content-page">
						{data.article.title}
					</H1>
					<div class="flex items-center gap-8 flex-wrap">
						<div>
							<div>
								<span>
									<span>Por</span>
									<a
										href="/profile/{data.article.author.display_name}"
										class="link text-summit-light dark:text-summit font-medium"
									>
										{data.article.author.name}
									</a>
								</span>
							</div>
							<Time
								variant="absolute"
								created_at={data.article.created_at}
								updated_at={data.article.updated_at}
							/>
						</div>
						<div class="ml-auto flex items-center gap-2">
							<Button.Square size="10" icon="bxs-bookmark">
								<Text.Paragraph>
									Añadir a <a href="/bookmarks" class="link font-medium">Marcadores</a>
								</Text.Paragraph>
							</Button.Square>
							{#if $user && $user.id === data.article.author.id}
								{#if data.article.draft}
									<Button.Square
										size="10"
										icon="bxs-cog"
										label="Editar Artículo"
										href="/dashboard/{data.article.draft.id}/editor"
									/>
								{/if}
								<!-- TODO: HANDLE ARTICLE WITH DELETED DRAFT -->
								<!-- WE USE THE ARTICLE ID INSTEAD OF THE DRAFT -->
								<!-- DRAFT WILL NOT BE FOUND THEN WE FETCH THE ARTICLE AND CLONE IT INTO A DRAFT -->
								<!-- THEN WE SET THE ARTICLE DRAFT PROPERTY TO THAT NEW DRAFT -->
							{/if}
							<Button.Square size="10" icon="bxs-share-alt" label="Compartir" />
						</div>
					</div>
				</header>
			</div>
			<Image variant="figure" src={data.article.image_url} caption={data.article?.image_label} />
			<!-- ARTICLE-CONTENT -->
			<Text.Group>
				{@html data.article.content}
			</Text.Group>
		</article>
		<aside class="col-span-4">
			<CardCollection variant="column">
				Más de <a class="link font-semibold underline" href="/articles">LBP</a>
			</CardCollection>
		</aside>
	</div>
	<CardCollection variant="row-collection" rows={2}>
		Más en <a class="link font-semibold underline" href="/articles">Nacionales</a>
	</CardCollection>
</Main>
