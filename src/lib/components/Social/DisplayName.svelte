<script lang="ts">
	export let link = true;
	export let display_name = "SnakeGuitar";
	export let smaller = false;
</script>

{#if link}
	<a href="/profile/{display_name}" class="link font-medium text-lesser" class:text-sm={smaller}>
		@{display_name}
	</a>
{:else}
	<span class="font-medium text-lesser" class:text-sm={smaller}>
		@{display_name}
	</span>
{/if}
