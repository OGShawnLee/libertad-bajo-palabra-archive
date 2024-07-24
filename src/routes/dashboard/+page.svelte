<script lang="ts">
	import { Button, Category, H1, H2, Log, Separator, Social, Time } from '$lib/components';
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
			<section class="dashboard-section">
				<header>
					<h3 class="heading-3">Borradores</h3>
				</header>
				<Separator class="-mx-4 my-4" />
				<p class="text-5xl font-black text-summit-light dark:text-summit">
					{data.statistics?.draft_count}
				</p>
			</section>
			<section class="dashboard-section">
				<header>
					<h3 class="heading-3">Registros</h3>
				</header>
				<Separator class="-mx-4 my-4" />
				<p class="text-5xl font-black text-summit-light dark:text-summit">
					{data.statistics?.log_count}
				</p>
			</section>
		</section>
		<section class="lg:col-span-8 dashboard-section">
			<header>
				<H2 variant="page">Borradores</H2>
				<p class="text-sm text-lesser-light dark:text-lesser">
					Administre los borradores de noticia que usted ha creado.
				</p>
			</header>
			<Separator class="-mx-4 my-4" />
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
								<form action="?/publish" method="post" use:enhance>
									<Button.Square icon="bxs-send" label="Publicar" size="10" type="submit" />
									<input type="hidden" name="id" value={draft.id} />
								</form>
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
		</section>
		<div class="grid gap-y-8 lg:(col-span-4 gap-y-4)">
			<section class="dashboard-section">
				<header>
					<H2 variant="page">Equipo</H2>
					<p class="text-sm text-lesser-light dark:text-lesser">
						Visualice los miembros de la plataforma.
					</p>
				</header>
				<Separator class="-mx-4 my-4" />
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
			</section>
			<section class="dashboard-section">
				<header>
					<H2 variant="page">Registros</H2>
					<p class="text-sm text-lesser-light dark:text-lesser">
						Mantenganse al tanto de sus acciones.
					</p>
				</header>
				<Separator class="-mx-4 my-4" />
				<div class="grid gap-8">
					{#each data.logs as { id, action, record, created_at } (id)}
						<Log {action} {record} {created_at} is_article={record?.is_article} />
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
			</section>
		</div>
	</div>
</main>

<style>
	.dashboard-section {
		--uno: 'p-4 border border-button-light dark:border-button';
	}
</style>
