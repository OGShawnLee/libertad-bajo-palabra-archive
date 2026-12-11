<script lang="ts">
	export let grid: string;
</script>

<tr
	class="px-4 {grid} border-b border-button-light dark:border-button hover:(bg-button-light dark:bg-button)"
>
	<slot />
</tr>
