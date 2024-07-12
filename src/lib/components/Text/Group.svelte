<script lang="ts">
	export let padding: 'px-0' | 'px-4 sm:px-8' = 'px-4 sm:px-8';
</script>

<div class="{padding} grid gap-4">
	<slot />
</div>
