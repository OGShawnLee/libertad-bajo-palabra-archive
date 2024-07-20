<script>
	import { Log, Table } from '$lib/components';

	export let data;
</script>

<svelte:head>
	<title>Registros (Dashboard) - LBP Noticias</title>
</svelte:head>

<main class="grid gap-8">
	<h1 class="cabinet-heading font-extrabold text-4xl sm:text-5xl">Registros</h1>
	<Table.Root width="min-w-6xl">
		<thead>
			<Table.Row grid="grid grid-cols-12 gap-24">
				<Table.Head span="col-span-2">Fecha</Table.Head>
				<Table.Head span="col-span-2">Acción</Table.Head>
				<Table.Head span="col-span-8">Título</Table.Head>
			</Table.Row>
		</thead>
		<tbody>
			{#each data.logs as { id, action, article, created_at } (id)}
				<Log variant="table-row" {action} {article} {created_at} />
			{/each}
		</tbody>
	</Table.Root>
</main>

<style>
	.cabinet-heading {
		--uno: 'font-cabinet text-summit-light dark:text-summit';
	}
</style>
