<script lang="ts">
	let className: string | undefined = undefined;

	export { className as class };
	export let icon: IconProp | undefined = undefined;
</script>

<slot>
	<svelte:component this={icon} class={className} />
</slot>
