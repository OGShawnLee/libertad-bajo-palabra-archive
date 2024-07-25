<script lang="ts">
	import { Button, Card, Category, Dashboard, H1, H2, Separator, Social, Time } from '@components';
	import { enhance } from '$app/forms';

	export let data;
</script>

<svelte:head>
	<title>Dashboard - LBP Noticias</title>
</svelte:head>

<main class="grid gap-8">
	<H1 variant="page">Dashboard</H1>
	<div class="grid items-start gap-4 gap-y-8 lg:(grid-cols-12 gap-y-4)">
		<section
			class="grid grid-cols-2 grid-cols-12 gap-4 sm:grid-cols-3 lg:(col-span-12 grid-cols-6)"
		>
			<H2 variant="hidden">Estadisticas</H2>
			<Dashboard.Stat title="Artículos" count={data.statistics.article_count} />
			<Dashboard.Stat title="Columnas" count={data.statistics.column_count} />
			<Dashboard.Stat title="Borradores" count={data.statistics.draft_count} />
			<Dashboard.Stat title="Registros" count={data.statistics.log_count} />
		</section>
		<Dashboard.Section
			width="lg:col-span-12"
			title="Artículos"
			subtitle="Administre los artículos que usted ha publicado."
		>
			<div class="article-collection">
				{#each data.articles as article (article.id)}
					<Card.Article {article} variant="medium" />
				{/each}
			</div>
		</Dashboard.Section>
		<Dashboard.Section
			width="lg:col-span-8"
			title="Borradores"
			subtitle="Administre los borradores de noticia que usted ha creado."
		>
			<div class="grid gap-8">
				{#each data.drafts as draft (draft.id)}
					<article class="flex flex-col gap-4 {draft.image_url ? 'sm:(grid grid-cols-12)' : ''}">
						{#if draft.image_url}
							<div class="sm:col-span-4 w-full h-full">
								<img
									class="w-full h-full object-center object-cover"
									src={draft.image_url}
									alt={draft.image_label}
								/>
							</div>
						{/if}
						<div class="grid gap-2 {draft.image_url ? 'col-span-8' : 'col-span-12'}">
							<div class="flex flex-col-reverse">
								<header>
									<h3 class="heading-3">
										<a href="/dashboard/{draft.id}/editor" class="link">
											{draft.title}
										</a>
									</h3>
								</header>
								<Category.Collection reach={draft.geographic_reach} topics={draft.topics} />
							</div>
							<Time
								variant="absolute"
								created_at={draft.created_at}
								updated_at={draft.updated_at}
							/>
						</div>
						<div class="flex gap-2">
							{#if draft.can_be_published}
								{#if draft.is_published}
									<form action="?/publish" method="post" use:enhance>
										<Button.Square icon="bxs-send" label="Actualizar Artículo" size="10" type="submit" />
										<input type="hidden" name="id" value={draft.id} />
									</form>
								{:else}
									<form action="?/publish" method="post" use:enhance>
										<Button.Square main icon="bxs-send" label="Publicar" size="10" type="submit" />
										<input type="hidden" name="id" value={draft.id} />
									</form>
								{/if}
							{/if}
							<Button.Square
								icon="bxs-edit"
								label="Editar"
								size="10"
								href="/dashboard/{draft.id}/editor"
							/>
							<Button.Square icon="bxs-trash" label="Borrar" size="10" />
						</div>
					</article>
				{/each}
			</div>
		</Dashboard.Section>
		<div class="grid gap-y-8 lg:(col-span-4 gap-y-4)">
			<Dashboard.Section title="Equipo" subtitle="Visualice los miembros de la plataforma.">
				<div class="grid gap-8">
					{#each data.members as member (member.id)}
						<article class="flex items-center gap-4">
							<Social.Avatar size="size-12" />
							<div class="grid">
								<h3 class="heading-3">
									<a href="/profile/{member.display_name}" class="link">
										{member.name}
									</a>
								</h3>
								<a
									href="/profile/{member.display_name}"
									class="link text-sm text-lesser-light dark:text-lesser">@{member.display_name}</a
								>
							</div>
						</article>
					{/each}
				</div>
			</Dashboard.Section>
			<Dashboard.Section title="Columnas" subtitle="Su rincón personal donde puede expresar su opinión.">
				<div class="grid gap-8">
					{#each data.columns as column (column.id)}
						<article>
							<h3 class="heading-3">
								<a href="/column/{column.id}" class="link">
									{column.title}
								</a>
							</h3>
							<Time
								variant="absolute"
								created_at={column.created_at}
								updated_at={column.updated_at}
							/>
						</article>
					{/each}
				</div>
			</Dashboard.Section>
			<Dashboard.Section title="Registros" subtitle="Mantengase al tanto de sus acciones.">
				<div class="grid gap-8">
					{#each data.logs as log (log.id)}
						<Dashboard.Log {log} />
					{/each}
				</div>
				<Separator class="-mx-8 my-4" />
				<footer class="flex items-center justify-end">
					<a
						href="/dashboard/logs"
						class="ml-auto link font-medium text-sm text-lesser-light dark:text-lesser"
					>
						Ver más registros
					</a>
				</footer>
			</Dashboard.Section>
		</div>
	</div>
</main>

<style>
	.dashboard-section {
		--uno: 'p-4 border border-button-light dark:border-button';
	}
</style>
