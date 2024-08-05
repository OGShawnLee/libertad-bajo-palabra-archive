<script lang="ts">
	import type { Column } from "@interfaces";

	export let asLink = false;
	export let column: Pick<Column, "id" | "title"> = {
		id: "1",
		title: "Viernes Contemporáneo",
	};
	export let size: "xs" | "sm" = "xs";
</script>

<svelte:element
	this={asLink ? "a" : "span"}
	class="badge badge--column"
	href="/column/{column.title}"
	data-size={size}
>
	{column.title}
</svelte:element>
