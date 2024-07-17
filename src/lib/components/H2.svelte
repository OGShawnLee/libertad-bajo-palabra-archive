<script lang="ts">
	import type { Builder } from 'bits-ui';
	import { builderActions, getAttrs } from 'bits-ui';

	export let builders: Builder[] = [];
	export let variant: 'section-heading' | 'article-content-heading' | 'hidden' = 'section-heading';
</script>

{#if variant === 'section-heading'}
	<h2 class="tip-tap-heading uppercase" use:builderActions={{ builders }} {...getAttrs(builders)}>
		<slot />
	</h2>
{/if}

{#if variant === 'article-content-heading'}
	<h2 class="tip-tap-heading">
		<slot />
	</h2>
{/if}

{#if variant === 'hidden'}
	<h2 class="sr-only">
		<slot />
	</h2>
{/if}
