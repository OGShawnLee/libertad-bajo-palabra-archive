<script lang="ts">
	import { Icon, Log, Separator, Social } from '$lib/components';
	import { formatter } from '$lib';

	export let data;
</script>

<svelte:head>
	<title>Dashboard - LBP Noticias</title>
</svelte:head>

<main class="grid gap-8">
	<h1 class="cabinet-heading font-extrabold text-4xl sm:text-5xl">Dashboard</h1>
	<div class="grid lg:grid-cols-12 items-start gap-4">
		<section class="lg:col-span-8 dashboard-section">
			<header>
				<h2 class="cabinet-heading font-semibold text-3xl">Borradores</h2>
				<p class="text-sm text-lesser-light dark:text-lesser">
					Administre los borradores de noticia que usted ha creado.
				</p>
			</header>
			<Separator class="-mx-4 my-4" />
			<div class="grid gap-4">
				{#each data.drafts as draft (draft.id)}
					<article class="flex flex-col gap-4 items-center {draft.image_url ? 'sm:(grid grid-cols-12)' : ''}">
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
							<h3 class="cabinet-heading font-semibold text-2xl">
								<a href="/dashboard/{draft.id}/editor" class="link">
									{draft.title}
								</a>
							</h3>
							<div class="flex flex-wrap gap-x-4">
								{#if draft.updated_at}
									<Icon.Root>
										<Icon.Icon icon="bx-calendar-edit" size="text-base" />
										<time
											class="text-sm text-lesser-light dark:text-lesser"
											datetime={draft.updated_at.toISOString()}
										>
											{formatter.format(draft.updated_at)}
										</time>
									</Icon.Root>
								{/if}
								<Icon.Root>
									<Icon.Icon icon="bx-calendar" size="text-base" />
									<time
										class="text-sm text-lesser-light dark:text-lesser"
										datetime={draft.created_at.toISOString()}
									>
										{formatter.format(draft.created_at)}
									</time>
								</Icon.Root>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</section>
		<div class="lg:col-span-4 grid gap-4">
			<section class="dashboard-section">
				<header>
					<h2 class="cabinet-heading font-semibold text-3xl">Equipo</h2>
					<p class="text-sm text-lesser-light dark:text-lesser">
						Visualice los miembros de la plataforma.
					</p>
				</header>
				<Separator class="-mx-4 my-4" />
				<div class="grid gap-4">
					{#each data.members as member (member.id)}
						<article class="flex items-center gap-4">
							<Social.Avatar size="size-12" />
							<div class="grid">
								<h3 class="cabinet-heading font-semibold text-lg">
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
					<h2 class="cabinet-heading font-semibold text-3xl">Registros</h2>
					<p class="text-sm text-lesser-light dark:text-lesser">
						Mantenganse al tanto de sus acciones.
					</p>
				</header>
				<Separator class="-mx-4 my-4" />
				<div class="grid gap-4">
					{#each data.logs as { id, action, article, created_at } (id)}
						<Log {action} {article} {created_at} />
					{/each}
				</div>
				<Separator class="-mx-8 my-4"/>
				<footer class="flex items-center justify-end">
					<a href="/dashboard/logs" class="ml-auto link font-medium text-sm text-lesser-light dark:text-lesser">
						Ver más registros
					</a>
				</footer>
			</section>
		</div>
	</div>
</main>

<style>
	.cabinet-heading {
		--uno: 'font-cabinet text-summit-light dark:text-summit';
	}

	.dashboard-section {
		--uno: 'p-4 border border-button-light dark:border-button';
	}
</style>
