<script lang="ts">
	export let link = true;
	export let display_name = "SnakeGuitar";
</script>

{#if link}
	<a href="/profile/{display_name}" class="link font-medium text-lesser">
		@{display_name}
	</a>
{:else}
	<span class="font-medium text-lesser">
		@{display_name}
	</span>
{/if}
