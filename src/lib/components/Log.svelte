<script lang="ts">
	import type { Action, Draft } from '$lib/interfaces';
	import Time from './Time.svelte';
	import { Icon } from './Icon';
	import { Table } from './Table';

	export let action: Action;
	export let record: Pick<Draft, 'id' | 'title'> | null;
	export let created_at: Date;
	export let variant: 'card' | 'table-row' = 'card';
	export let is_article: boolean | null;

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
		<i class="bx {icon[action]} text-5xl"></i>
		<div>
			<h3>
				<strong class="font-semibold">
					{label[action]}
				</strong>
				un
				{#if record}
					{#if is_article}
						<a class="link font-medium underline" href="/article/{record.id}"> artículo </a>
					{:else}
						<a class="link font-medium underline" href="/dashboard/{record.id}/editor">
							borrador
						</a>
					{/if}
				{:else}
					<span class="font-medium">borrador</span>
				{/if}
			</h3>
			<Time variant="relative" {created_at} />
		</div>
	</article>
{/if}

{#if variant === 'table-row'}
	<Table.Row grid="grid grid-cols-12 gap-24">
		<Table.Cell class="min-w-max" span="col-span-2">
			{#if action === 'ADD'}
				<Time variant="absolute" {created_at} />
			{:else}
				<Time variant="absolute" updated_at={created_at} />
			{/if}
		</Table.Cell>
		<Table.Cell span="col-span-2">
			<Icon.Root>
				<Icon.Icon icon={icon[action]} />
				<span class="text-sm text-lesser-light dark:text-lesser">{label[action]}</span>
			</Icon.Root>
		</Table.Cell>
		{#if record}
			<Table.Cell span="col-span-8" class="flex items-center">
				<a href="/dashboard/{record.id}/editor" class="link font-medium">
					{record.title}
				</a>
			</Table.Cell>
		{/if}
	</Table.Row>
{/if}

<style>
	.cabinet-heading {
		--uno: 'font-cabinet text-summit-light dark:text-summit';
	}
</style>
