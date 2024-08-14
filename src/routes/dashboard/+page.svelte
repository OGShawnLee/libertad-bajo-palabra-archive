<script lang="ts">
	import type { ActionResult } from "@sveltejs/kit";
	import { Badge, Button, Dashboard, Separator, Social, Time, createToast } from "@components";
	import { Bird, Cog, Newspaper, Play, Rabbit, Trash } from "lucide-svelte";
	import { enhance } from "$app/forms";
	import { slide } from "svelte/transition";

	export let data;

	function handleDraftDelete(draft: (typeof data.drafts)[0], i: number) {
		data.drafts.splice(i, 1);
		if (data.metrics) {
			data.metrics.draft_count--;
			data.metrics.log_count++;
		}
		data.logs = data.logs.concat({
			id: draft.id,
			action: "REMOVE",
			record: null,
			created_at: new Date()
		});
		return function (event: { result: ActionResult }) {
			if (event.result.type === "success") {
				createToast({
					data: {
						title: "Borrador eliminado",
						description: "Borrador ha sido eliminado satisfactoriamente.",
						type: "SUCCESS"
					}
				});
			} else {
				createToast({
					data: {
						title: "Borrador no eliminado",
						description: "Borrador no ha sido eliminado, intente de nuevo más tarde.",
						type: "ERROR"
					}
				});
				data.drafts.splice(i, 0, draft);
				if (data.metrics) {
					data.metrics.draft_count++;
					data.metrics.log_count--;
				}
				data.logs = data.logs.filter((it) => it.id !== draft.id);
			}
		};
	}

	function handleLogsDelete() {
		const previous = data.logs;
		data.logs = [];
		if (data.metrics) data.metrics.log_count = 0;
		return function (event: { result: ActionResult }) {
			if (event.result.type === "success") {
				createToast({
					data: {
						title: "Registros eliminados",
						description: "Registros han sido eliminados satisfactoriamente.",
						type: "SUCCESS"
					}
				});
			} else {
				createToast({
					data: {
						title: "Registros no eliminados",
						description: "Registros no han sido eliminados, intente de nuevo más tarde.",
						type: "ERROR"
					}
				});
				data.logs = previous;
				if (data.metrics) data.metrics.log_count = previous.length;
			}
		};
	}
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
		<div class="grid gap-y-8 lg:(col-span-8 gap-y-4)">
			<Dashboard.Section
				title="Borradores"
				subtitle="Administre y visualice sus borradores de noticia rápidamente."
			>
				<div class="grid gap-8">
					{#each data.drafts as draft, i (draft.id)}
						<article
							class="flex flex-col gap-6 {draft.picture
								? 'sm:(grid items-center grid-cols-12)'
								: ''}"
							transition:slide={{ duration: 150 }}
						>
							{#if draft.picture}
								<div class="w-full h-full sm:col-span-4">
									<img
										class="w-full h-full object-center object-cover rounded-md"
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
										<Badge.Categories
											geographic_reach={draft.geographic_reach}
											topics={draft.topics}
										/>
									{/if}
									<h3 class="heading heading--4">
										<a
											href="/dashboard/editor/{draft.id}/{draft.column
												? 'opinion'
												: 'article'}/start"
											class="link"
										>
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
									{#if draft.is_different_article || draft.is_different_opinion || draft.is_different_picture}
										<form
											class="min-w-max"
											action="?/{draft.column ? 'update-opinion' : 'update-article'}"
											method="post"
											use:enhance
										>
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
											text={draft.can_be_published_as_notice
												? "Publicar Noticia"
												: "Publicar Opinión"}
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
								<form
									action="?/delete"
									method="post"
									use:enhance={() => handleDraftDelete(draft, i)}
								>
									<input type="hidden" name="id" value={draft.id} />
									<Button.Square
										icon={Trash}
										size="size-10"
										label="Eliminar Borrador"
										type="submit"
									/>
								</form>
							</div>
						</article>
					{:else}
						<div class="icon-collection text-lesser">
							<Rabbit size={24} />
							<span class="text-sm">No hay nada que mostrar aquí.</span>
						</div>
					{/each}
				</div>
			</Dashboard.Section>
			<Dashboard.Section title="Marcadores" subtitle="Mantenganse al tanto de ciertos artículos.">
				<div class="grid gap-8">
					{#each data.bookmarks as bookmark, i (bookmark.id)}
						<div transition:slide={{ duration: 150 }}>
							<Dashboard.Bookmark
								{bookmark}
								on:remove={() => {
									data.bookmarks = data.bookmarks.filter((it) => it.id !== bookmark.id);
								}}
							/>
						</div>
					{:else}
						<div class="icon-collection text-lesser">
							<Rabbit size={24} />
							<span class="text-sm">No hay nada que mostrar aquí.</span>
						</div>
					{/each}
				</div>
			</Dashboard.Section>
		</div>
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
								updated_at={column.updated_at}
							/>
						</article>
					{/each}
				</div>
			</Dashboard.Section>
			<Dashboard.Section title="Registros" subtitle="Mantenganse al tanto de sus acciones.">
				<div class="grid gap-4">
					{#each data.logs as log (log.id)}
						<div transition:slide={{ duration: 150 }}>
							<Dashboard.Log {log} record={log.record} />
						</div>
					{:else}
						<div class="icon-group text-lesser">
							<Bird size={16} />
							<span class="text-xs">No hay nada que mostrar aquí.</span>
						</div>
					{/each}
				</div>
				{#if data.logs.length > 0}
					<Separator class="-mx-8 my-4" />
					<footer class="flex items-center justify-between">
						<form action="?/delete-logs" method="post" use:enhance={handleLogsDelete}>
							<button class="bg-transparent text-sm" type="submit">Limpiar registros</button>
						</form>
						{#if data.logs.length > 15}
							<a href="/dashboard/logs" class="link font-medium text-sm text-lesser">
								Ver más registros
							</a>
						{/if}
					</footer>
				{/if}
			</Dashboard.Section>
		</div>
	</div>
</main>
