<script lang="ts">
	import type { Action } from "@interfaces";
	import Time from "@components/Time.svelte";
	import { Table } from "@components/Table";
	import { ClipboardPen, ClipboardPlus, ClipboardX } from "lucide-svelte";
	import { f } from "$lib";

	interface Log {
		id: string;
		record: {
			id: string;
			title: string;
			column: { id: string } | null;
			__type__: { name: string };
		} | null;
		action: Action;
		created_at: Date;
	}

	export let log: Log;
	export let variant: "card" | "table-row" = "card";

	const ActionEnumeration: Record<Action, { icon: IconProp; label: string }> = {
		ADD: { icon: ClipboardPlus, label: "Creó" },
		EDIT: { icon: ClipboardPen, label: "Actualizó" },
		REMOVE: { icon: ClipboardX, label: "Eliminó" }
	};
	const TypeEnumeration: Record<string, { href: string; label: string; article: string }> = {
		"default::Column": { href: "/column/{0}", label: "columna", article: "una" },
		"default::Draft": {
			href: "/dashboard/editor/{0}/{1}/start",
			label: "borrador",
			article: "un"
		},
		"default::News": { href: "/article/{0}", label: "noticia", article: "una" },
		"default::Opinion": { href: "/opinion/{0}", label: "opinión", article: "una" }
	};
	const { icon, label } = ActionEnumeration[log.action];
</script>

{#if variant === "card"}
	<article class="button-collection">
		<div class="size-12 grid-center bg-button-light/50 dark:bg-button/50">
			<svelte:component this={icon} class="heading" />
		</div>
		<div>
			<h3>
				<strong class="heading font-medium"> {label} </strong>
				{#if log.record}
					{@const type = TypeEnumeration[log.record.__type__.name]}
					{type.article}
					<a
						class="TypeEnumeration font-medium underline underline-offset-3"
						href={f(type.href, log.record.id, log.record.column ? "opinion" : "article")}
					>
						{type.label}
					</a>
				{:else}
					un borrador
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
		{#if log.record}
			{@const type = TypeEnumeration[log.record.__type__.name]}
			<Table.Cell span="col-span-8" class="flex items-center">
				<a class="heading TypeEnumeration" href={f(type.href, log.record.id, log.record.column ? 'opinion' : "article")}>
					{log.record.title}
				</a>
			</Table.Cell>
		{/if}
	</Table.Row>
{/if}
