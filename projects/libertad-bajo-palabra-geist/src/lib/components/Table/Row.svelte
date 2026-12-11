<script lang="ts">
	export let grid: string;
</script>

<tr class="with-border px-4 {grid} hover:(bg-button-light/50 dark:bg-button/50)">
	<slot />
</tr>
