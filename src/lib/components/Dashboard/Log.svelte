<script lang="ts">
	import type { Action, Log, Record as ERecord, helper } from "@interfaces";
	import Time from "@components/Time.svelte";
	import { Table } from "@components/Table";
	import { ClipboardPen, ClipboardPlus, ClipboardX } from "lucide-svelte";
	import { f } from "$lib";

	export let log: helper.Props<Log>;
	export let record: Pick<helper.Props<ERecord>, "id" | "title"> | null;
	export let variant: "card" | "table-row" = "card";

	const enumeration: Record<Action, { icon: IconProp; label: string }> = {
		ADD: { icon: ClipboardPlus, label: "Creó" },
		EDIT: { icon: ClipboardPen, label: "Actualizó" },
		REMOVE: { icon: ClipboardX, label: "Eliminó" }
	};
	const { icon, label } = enumeration[log.action];
</script>

{#if variant === "card"}
	<article class="button-collection">
		<div class="size-12 grid-center bg-button-light/50 dark:bg-button/50">
			<svelte:component this={icon} class="heading" />
		</div>
		<div>
			<h3>
				<strong class="heading font-medium"> {label} </strong>
				un
				{#if record}
					<a
						class="link font-medium underline underline-offset-3"
						href="/dashboard/{record.id}/editor/start"
					>
						borrador
					</a>
				{:else}
					borrador
				{/if}
			</h3>
			<Time variant="relative" created_at={log.created_at} iconless />
		</div>
	</article>
{/if}

{#if variant === "table-row"}
	<Table.Row grid="grid grid-cols-12 gap-24">
		<Table.Cell class="min-w-max" span="col-span-2">
			<Time let:formatter>
				<time datetime={log.created_at.toISOString()}>
					{formatter.format(log.created_at)}
				</time>
			</Time>
		</Table.Cell>
		<Table.Cell span="col-span-2">
			<div class="flex gap-4">
					<svelte:component this={icon} class="heading" />
				<p>{label}</p>
			</div>
		</Table.Cell>
		{#if record}
			<Table.Cell span="col-span-8" class="flex items-center">
				<a class="heading link" href={f("/dashboard/{0}/editor/start", record.id)}>
					{record.title}
				</a>
			</Table.Cell>
		{/if}
	</Table.Row>
{/if}
