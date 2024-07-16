<script lang="ts">
	import Avatar from './Avatar.svelte';
</script>

<a class="py-4 flex justify-between outline-none" href="/profile" on:click>
	<div class="grid">
		<span class="font-medium text-summit-light dark:text-summit">Luis Donaldo Ortiz García</span>
		<span class="font-medium text-sm text-lesser-light dark:text-lesser"> @SnakeGuitar </span>
	</div>
	<Avatar size="size-12" />
</a>
