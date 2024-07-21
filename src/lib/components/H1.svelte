<script lang="ts">
	export let variant: 'auth-page' | 'content-page' | 'page' = 'page';
</script>

{#if variant === 'auth-page'}
	<h1 class="heading uppercase text-2xl sm:text-3xl">
		<slot />
	</h1>
{:else if variant === 'content-page'}
	<h1 class="heading font-medium text-4xl">
		<slot />
	</h1>
{:else if variant === 'page'}
	<h1 class="heading uppercase text-4xl">
		<slot />
	</h1>
{/if}
