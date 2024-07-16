<script lang="ts">
	import Avatar from './Avatar.svelte';
	import DisplayName from './DisplayName.svelte';
</script>

<a class="py-4 flex justify-between outline-none" href="/profile" on:click>
	<div class="grid">
		<span class="text-xl font-medium font-khand text-summit-light dark:text-summit">Luis Donaldo Ortiz García</span>
		<DisplayName link={false}/>
	</div>
	<Avatar size="size-12" />
</a>
