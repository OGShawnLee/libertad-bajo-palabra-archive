<script lang="ts">
	import type { Action, Log, Record as ERecord, helper } from "@interfaces";
	import { Time } from "@components";
	import { ClipboardPen, ClipboardPlus, ClipboardX } from "lucide-svelte";

	export let log: helper.Props<Log>;
	export let record: Pick<helper.Props<ERecord>, "id" | "title"> | null;

	const enumeration: Record<Action, { icon: IconProp; label: string }> = {
		ADD: { icon: ClipboardPlus, label: "Creó" },
		EDIT: { icon: ClipboardPen, label: "Actualizó" },
		REMOVE: { icon: ClipboardX, label: "Eliminó" }
	};
	const { icon, label } = enumeration[log.action];
</script>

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
