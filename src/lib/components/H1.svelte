<script lang="ts">
	export let variant: 'content-page' | 'page' = 'page';
</script>

<h1 class="heading text-3xl md:text-4xl" class:uppercase={variant === 'page'}>
	<slot />
</h1>
