<script lang="ts">
	import type { Action } from '@interfaces';
	import Time from '@components/Time.svelte';
	import { Icon } from '@components/Icon';
	import { Table } from '@components/Table';
	import { f } from '$lib';

	export let log: {
		id: string;
		action: Action;
		record: {
			id: string;
			title: string;
			is_article: boolean | null;
			is_column: boolean | null;
		} | null;
		created_at: Date;
	};
	export let variant: 'card' | 'table-row' = 'card';

	const icon: Record<Action, string> = {
		ADD: 'bxs-file',
		MUTATE: 'bxs-cog',
		REMOVE: 'bxs-trash'
	};
	const label: Record<Action, string> = {
		ADD: 'Creó',
		MUTATE: 'Actualizó',
		REMOVE: 'Eliminó'
	};
</script>

{#if variant === 'card'}
	<article class="flex items-center gap-4">
		<i class="bx {icon[log.action]} text-5xl"></i>
		<div>
			<h3>
				<strong class="font-semibold">
					{label[log.action]}
				</strong>
				{#if log.record}
					{#if log.record.is_article}
						un
						<a class="link font-medium underline underline-offset-3" href="/article/{log.record.id}"> artículo </a>
					{:else if log.record.is_column}
						una
						<a class="link font-medium underline underline-offset-3" href="/column/{log.record.id}"> columna </a>
					{:else}
						un
						<a class="link font-medium underline underline-offset-3" href="/dashboard/{log.record.id}/editor">
							borrador
						</a>
					{/if}
				{:else}
					<span class="font-medium">borrador</span>
				{/if}
			</h3>
			<Time variant="relative" created_at={log.created_at} />
		</div>
	</article>
{/if}

{#if variant === 'table-row'}
	<Table.Row grid="grid grid-cols-12 gap-24">
		<Table.Cell class="min-w-max" span="col-span-2">
			{#if log.action === 'ADD'}
				<Time variant="absolute" created_at={log.created_at} />
			{:else}
				<Time variant="absolute" updated_at={log.created_at} />
			{/if}
		</Table.Cell>
		<Table.Cell span="col-span-2">
			<Icon.Root>
				<Icon.Icon icon={icon[log.action]} />
				<span class="text-sm text-lesser-light dark:text-lesser">{label[log.action]}</span>
			</Icon.Root>
		</Table.Cell>
		{#if log.record}
			<Table.Cell span="col-span-8" class="flex items-center">
				{#if log.record.is_column}
					<a href="/column/{log.record.id}" class="link font-medium">
						{log.record.title}
					</a>
				{:else if log.record.is_article}
					<a href="/article/{log.record.id}" class="link font-medium">
						{log.record.title}
					</a>
				{:else}
					<a href={f('/dashboard/{0}/editor', log.record.id)} class="link font-medium">
						{log.record.title}
					</a>
				{/if}
			</Table.Cell>
		{/if}
	</Table.Row>
{/if}

<style>
	.cabinet-heading {
		--uno: 'font-cabinet text-summit-light dark:text-summit';
	}
</style>
