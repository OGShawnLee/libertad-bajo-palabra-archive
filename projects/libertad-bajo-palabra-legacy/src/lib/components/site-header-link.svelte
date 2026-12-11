<script lang="ts">
	import { page } from '$app/stores';

	export let title: string;
	export let href: string;
	export let disabled = false;

	$: active = $page.url.pathname === href;
</script>

{#if disabled}
	<span class="text-text-color-light dark:text-text-color-side">{title}</span>
{:else}
	<a class="min-w-max {active ? 'text-accent-light dark:text-accent' : 'link'}" {href}>
		{title}
	</a>
{/if}
