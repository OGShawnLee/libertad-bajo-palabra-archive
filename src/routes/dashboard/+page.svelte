<script>
	import { Badge, Button, Dashboard, Separator, Social, Time } from "@components";
	import { Cog, Newspaper, Play, Trash } from "lucide-svelte";
	import { enhance } from "$app/forms";

	export let data;
</script>

<svelte:head>
	<title>Dashboard - LBP Noticias</title>
</svelte:head>

<main class="grid gap-10">
	<header>
		<h1 class="heading heading--1">Dashboard</h1>
	</header>
	<Separator />
	<div class="grid items-start gap-4 gap-y-8 lg:(grid-cols-12 gap-y-4)">
		{#if data.metrics}
			<section
				class="grid grid-cols-2 grid-cols-12 gap-4 sm:grid-cols-3 lg:(col-span-12 grid-cols-6)"
			>
				<h2 class="sr-only">Estadisticas</h2>
				<Dashboard.Stat title="Artículos" count={data.metrics.article_count} />
				<Dashboard.Stat title="Columnas" count={data.metrics.column_count} />
				<Dashboard.Stat title="Borradores" count={data.metrics.draft_count} />
				<Dashboard.Stat title="Registros" count={data.metrics.log_count} />
				<Dashboard.Stat title="Noticias" count={data.metrics.news_count} />
				<Dashboard.Stat title="Opiniones" count={data.metrics.opinion_count} />
			</section>
		{/if}
		<Dashboard.Section
			width="lg:col-span-8"
			title="Borradores"
			subtitle="Administre y visualice sus borradores de noticia rápidamente."
		>
			<div class="grid gap-8">
				{#each data.drafts as draft (draft.id)}
					<article
						class="flex flex-col gap-6 {draft.picture ? 'sm:(grid items-center grid-cols-12)' : ''}"
					>
						{#if draft.picture}
							<div class="w-full h-full sm:col-span-4">
								<img
									class="w-full h-full object-center object-cover"
									src={draft.picture.image_url}
									alt={draft.picture.image_label}
								/>
							</div>
						{/if}
						<div class="grid gap-3 {draft.picture ? 'col-span-8' : 'col-span-12'}">
							<div class="grid gap-1.5">
								{#if draft.column}
									<Badge.Column column={draft.column} />
								{:else}
									<Badge.Categories geographic_reach={draft.geographic_reach} topics={draft.topics} />
								{/if}
								<h3 class="heading heading--4">
									<a href="/dashboard/editor/{draft.id}/{draft.column ? 'opinion' : 'article'}/start" class="link">
										{draft.title}
									</a>
								</h3>
							</div>
							<Time
								variant="absolute"
								created_at={draft.created_at}
								updated_at={draft.updated_at}
							/>
						</div>
						<div class="button-collection">
							{#if draft.article}
								{#if draft.is_different || draft.is_picture_different}
									<form class="min-w-max" action="?/update" method="post" use:enhance>
										<input type="hidden" name="id" value={draft.id} />
										<Button.Rectangle 
											height="h-10" 
											text="Actualizar {draft.column ? 'Opinión' : 'Artículo'}" 
											type="submit" 
										/>
									</form>
								{/if}
								<Button.Square
									icon={Newspaper}
									size="size-10"
									label="Ver {draft.column ? 'Opinión' : 'Artículo'}"
									href="/{draft.column ? 'opinion' : 'article'}/{draft.article.id}"
								/>
							{:else if draft.can_be_published_as_opinion || draft.can_be_published_as_notice}
								<form class="min-w-max" action="?/publish" method="post" use:enhance>
									<input type="hidden" name="id" value={draft.id} />
									<Button.Rectangle 
										main 
										height="h-10" 
										text={draft.can_be_published_as_notice ? 'Publicar Noticia' : 'Publicar Opinión'} 
										type="submit" 
									/>
								</form>
							{/if}
							<Button.Square
								icon={Cog}
								size="size-10"
								label="Editar Borrador"
								href="/dashboard/editor/{draft.id}/{draft.column ? 'opinion' : 'article'}/start"
							/>
							<Button.Square
								icon={Play}
								size="size-10"
								label="Previsualizar Borrador"
								href="/dashboard/draft/{draft.id}"
							/>
							<Button.Square icon={Trash} size="size-10" label="Eliminar Borrador" />
						</div>
					</article>
				{/each}
			</div>
		</Dashboard.Section>
		<div class="grid gap-y-8 lg:(col-span-4 gap-y-4)">
			<Dashboard.Section title="Equipo" subtitle="Visualice los miembros de la plataforma.">
				<div class="grid gap-8">
					{#each data.members as member (member.id)}
						<article class="icon-collection">
							<Social.Avatar size="size-12" />
							<div class="grid">
								<h3 class="heading heading--4 leading-tight">
									<a href="/profile/{member.display_name}" class="link">
										{member.name}
									</a>
								</h3>
								<Social.DisplayName display_name={member.display_name} link smaller />
							</div>
						</article>
					{/each}
				</div>
			</Dashboard.Section>
			<Dashboard.Section
				title="Columnas"
				subtitle="Su rincón personal donde puede expresar su opinión."
			>
				<div class="grid gap-8">
					{#each data.columns as column (column.id)}
						<article>
							<h3 class="heading heading--4">
								<a href="/column/{column.id}" class="link">
									{column.title}
								</a>
							</h3>
							<Time
								variant="absolute"
								created_at={column.created_at}
								updated_at={column.last_updated_at}
							/>
						</article>
					{/each}
				</div>
			</Dashboard.Section>
			<Dashboard.Section title="Registros" subtitle="Mantenganse al tanto de sus acciones">
				<div class="grid gap-4">
					{#each data.logs as log (log.id)}
						<Dashboard.Log {log} record={log.record} />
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
