<script lang="ts">
	import { Button } from '$lib/components';
	import { Icon } from '$lib/components/Icon';

	export let href: string;
	export let label: string;
	export let icon: string;
	export let square = false;
</script>

{#if square}
	<Button.Square size="10" {href} {label} {icon} />
{:else}
	<a
		class="h-10 flex items-center justify-between outline-none text-lesser-light dark:text-lesser focus:(text-summit-light dark:text-summit)"
		{href}
		on:click
	>
		{label}
		<Icon.Icon {icon} />
	</a>
{/if}
