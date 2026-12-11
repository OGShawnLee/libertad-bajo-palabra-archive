<script lang="ts">
	import { Icon } from '$lib/components/Icon';

	export let variant: 'twitter' | 'github' | 'linkedin';
</script>

{#if variant === 'twitter'}
	<Icon.Root color="text-common-light dark:text-common">
		<Icon.Icon icon="bxl-twitter" size="text-2xl" />
		<a href="/profile" class="link">@LuisDonaldo</a>
	</Icon.Root>
{/if}

{#if variant === 'github'}
	<Icon.Root color="text-common-light dark:text-common">
		<Icon.Icon icon="bxl-github" size="text-2xl" />
		<a href="/profile" class="link">@SnakeGuitar</a>
	</Icon.Root>
{/if}

{#if variant === 'linkedin'}
	<Icon.Root color="text-common-light dark:text-common">
		<Icon.Icon icon="bxl-linkedin-square" size="text-2xl" />
		<a href="/profile" class="link">Luis Donaldo Ortiz García</a>
	</Icon.Root>
{/if}
