<script lang="ts">
	import type { Builder } from 'bits-ui';
	import { builderActions, getAttrs } from 'bits-ui';

	export let builders: Builder[] = [];
	export let variant: 'content-page' | 'page' | 'hidden' = 'page';
</script>

{#if variant === 'page'}
	<h2 class="heading uppercase text-3xl" use:builderActions={{ builders }} {...getAttrs(builders)}>
		<slot />
	</h2>
{:else}
	<h2 class="heading text-3xl" class:sr-only={variant === 'hidden'}>
		<slot />
	</h2>
{/if}
