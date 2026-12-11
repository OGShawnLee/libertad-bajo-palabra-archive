<script lang="ts">
	import type { ComponentType } from "svelte";
	import type { Icon } from "lucide-svelte";

	let name: string;

	export let label: string;
	export let icon: ComponentType<Icon> | undefined = undefined;
	export let hidden = false;
	export { name as for };
</script>

{#if hidden}
	<label id="{name}-label" class="sr-only" for={name}>{label}</label>
{:else}
	<div class="button-collection px-4">
		<svelte:component this={icon} class="group-focus-within:text-accent" size={16} />
		<label id="{name}-label" class="text-summit-light dark:text-summit" for={name}>{label}</label>
	</div>
{/if}
