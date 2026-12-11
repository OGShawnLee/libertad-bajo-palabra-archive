<script lang="ts">
	import type { Column } from "@interfaces";

	export let asLink = false;
	export let asSkeleton = false;
	export let column: Pick<Column, "id" | "title"> = {
		id: "1",
		title: "Viernes Contemporáneo"
	};
	export let size: "xs" | "sm" = "xs";
</script>

{#if asSkeleton}
	<div class="h-3 w-36 bg-column-light/35 dark:bg-column/35"></div>
{:else}
	<div>
		<svelte:element
			this={asLink ? "a" : "span"}
			class="badge badge--column"
			href={asLink ? (column.id === "1" ? "/column" : "/column/" + column.id) : undefined}
			data-size={size}
		>
			{column.title}
		</svelte:element>
	</div>
{/if}
