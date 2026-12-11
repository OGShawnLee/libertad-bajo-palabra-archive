<script lang="ts">
	export let width: string;
</script>

<div class="overflow-x-auto">
	<table class="w-full {width}">
		<slot />
	</table>
</div>
