<script lang="ts">
	// import { formatter } from '$lib';
	import { H1, H2, Icon, Main, Social, Table } from '$lib/components';

	type Action = 'CREATE' | 'EDIT' | 'DELETE' | 'PUBLISH';
	type Target = 'ARTICLE' | 'COLUMN' | 'DRAFT';

	interface iLog {
		id: string;
		action: Action;
		created_at: Date;
		author: { name: string; display_name: string };
		target: { id: string; type: 'ARTICLE' | 'COLUMN' | 'DRAFT' };
	}

	const logs: iLog[] = [
		{
			id: '1',
			action: 'EDIT',
			created_at: new Date(),
			author: { name: 'Luis Donaldo Ortiz García', display_name: '@SnakeGuitar' },
			target: { id: '1', type: 'ARTICLE' }
		},
		{
			id: '2',
			action: 'PUBLISH',
			created_at: new Date(),
			author: { name: 'Luis Donaldo Ortiz García', display_name: '@SnakeGuitar' },
			target: { id: '2', type: 'ARTICLE' }
		},
		{
			id: '3',
			action: 'DELETE',
			created_at: new Date(),
			author: { name: 'Edgar Vázquez García', display_name: '@OGShawnLee' },
			target: { id: '3', type: 'COLUMN' }
		},
		{
			id: '4',
			action: 'CREATE',
			created_at: new Date(),
			author: { name: 'Luis Donaldo Ortiz García', display_name: '@SnakeGuitar' },
			target: { id: '4', type: 'DRAFT' }
		},
		{
			id: '5',
			action: 'CREATE',
			created_at: new Date(),
			author: { name: 'Edgar Vázquez García', display_name: '@OGShawnLee' },
			target: { id: '5', type: 'DRAFT' }
		}
	];

	const icons: Record<Action, string> = {
		CREATE: 'bxs-file',
		DELETE: 'bxs-trash',
		EDIT: 'bxs-cog',
		PUBLISH: 'bxs-news'
	};

	const typeLabel: Record<Target, string> = {
		ARTICLE: 'Noticia',
		COLUMN: 'Columna',
		DRAFT: 'Borrador'
	};
	const actionLabel: Record<Action, string> = {
		CREATE: 'Creado',
		DELETE: 'Eliminado',
		EDIT: 'Actualizado',
		PUBLISH: 'Publicado'
	};

	export let data;

	const formatter = new Intl.DateTimeFormat('es-MX', {
		year: 'numeric',
		hour12: true,
		hour: '2-digit',
		minute: '2-digit',
		month: '2-digit',
		day: '2-digit'
	});
</script>

<svelte:head>
	<title>Dashboard - LBP Noticias</title>
</svelte:head>

<Main gap="gap-10">
	<H1 variant="page">Dashboard</H1>
	<section class="grid gap-5">
		<H2 variant="section-heading">Borradores</H2>
		<div class="article-collection items-start">
			{#each data.drafts as draft (draft.id)}
				<article class="grid gap-2">
					<h3 class="heading text-xl">
						<a class="link" href="/dashboard/{draft.id}/editor">
							{draft.title}
						</a>
					</h3>
					<div class="grid">
						<Icon.Root>
							<Icon.Icon icon="bx-calendar" size="text-base" />
							<time class="text-xs text-lesser" datetime={draft.created_at.toISOString()}>
								{formatter.format(draft.created_at)}
							</time>
						</Icon.Root>
						{#if draft.updated_at}
							<Icon.Root>
								<Icon.Icon icon="bx-calendar-edit" size="text-base" />
								<time class="text-xs text-lesser" datetime={draft.updated_at.toISOString()}>
									{formatter.format(draft.updated_at)}
								</time>
							</Icon.Root>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</section>

	<!-- <CardCollection title="Borradores" variant="row-collection" /> -->
	<section class="grid gap-5">
		<H2>Equipo</H2>
		<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
			{#each data.members as member (member.id)}
				<Social.Card author={member} />
			{/each}
		</div>
	</section>
	<section class="grid gap-5">
		<H2>Registros</H2>
		<div class="overflow-x-auto">
			<Table.Root>
				<thead>
					<Table.Row grid="grid grid-cols-12">
						<Table.Head span="col-span-3">Fecha</Table.Head>
						<Table.Head span="col-span-4">Autor</Table.Head>
						<Table.Head span="col-span-3">Acción</Table.Head>
						<Table.Head span="col-span-2">Artículo</Table.Head>
					</Table.Row>
				</thead>
				<tbody>
					{#each logs as item (item.id)}
						<Table.Row grid="grid grid-cols-12">
							<Table.Cell class="uppercase font-khand" span="col-span-3">
								{formatter.format(item.created_at)}
							</Table.Cell>
							<Table.Cell span="col-span-4">
								<a class="link font-medium text-summit-light dark:text-summit" href="/profile">
									{item.author.name}
								</a>
							</Table.Cell>
							<Table.Cell class="gap-2" span="col-span-3">
								<i class="bx {icons[item.action]} text-xl"></i>
								<span> {actionLabel[item.action]} </span>
							</Table.Cell>
							<Table.Cell span="col-span-2">
								<a class="link font-medium text-summit-light dark:text-summit" href="/article">
									{typeLabel[item.target.type]}
								</a>
							</Table.Cell>
						</Table.Row>
					{/each}
				</tbody>
			</Table.Root>
		</div>
	</section>
</Main>
