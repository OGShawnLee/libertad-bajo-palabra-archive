<script lang="ts">
	import { Icon } from '$lib/components/Icon';

	let name: string;

	export let label: string;
	export let icon = '';
	export let hidden = false;
	export { name as for };
</script>

{#if hidden}
	<label id="{name}-label" class="sr-only" for={name}>{label}</label>
{:else}
	<Icon.Root variant="input-label-container">
		{#if icon}
			<Icon.Icon {icon} size="text-xl" />
		{/if}
		<label id="{name}-label" class="font-medium text-summit-light dark:text-summit" for={name}>{label}</label>
	</Icon.Root>
{/if}
