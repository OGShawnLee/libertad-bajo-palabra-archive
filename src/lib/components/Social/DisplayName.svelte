<script lang="ts">
	export let large = false;
	export let link = true;
  export let size: "text-base" | "text-sm" | "text-lg" = "text-base";
  export let display_name = "SnakeGuitar";
</script>

{#if link}
	<a
		href="/profile"
		class="link font-medium font-khand {size} text-lesser-light dark:text-lesser"
		class:text-lg={large}
	>
		@{display_name}
	</a>
{:else}
	<span class="font-medium font-khand {size} text-lesser-light dark:text-lesser" class:text-lg={large}>
		@{display_name}
	</span>
{/if}
