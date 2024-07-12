<script lang="ts">
	export let variant: 'column' | 'row' = 'column';
</script>

<div class="{variant === 'column' ? 'px-4 grid gap-2' : 'flex flex-wrap gap-x-4 gap-y-2'}">
	<slot />
</div>
