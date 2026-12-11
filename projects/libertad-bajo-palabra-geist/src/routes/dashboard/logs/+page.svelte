<script>
	import { Dashboard, Separator, Table } from '@components';

	export let data;
</script>

<svelte:head>
	<title>Registros (Dashboard) - LBP Noticias</title>
</svelte:head>

<main class="grid gap-10">
	<header>
		<h1 class="heading heading--1">Registros</h1>
	</header>
	<Separator />
	<Table.Root width="min-w-6xl">
		<thead>
			<Table.Row grid="grid grid-cols-12 gap-24">
				<Table.Head span="col-span-2">Fecha</Table.Head>
				<Table.Head span="col-span-2">Acción</Table.Head>
				<Table.Head span="col-span-8">Título</Table.Head>
			</Table.Row>
		</thead>
		<tbody>
			{#each data.logs as log (log.id)}
				<Dashboard.Log variant="table-row" {log} record={log.record} />
			{/each}
		</tbody>
	</Table.Root>
</main>