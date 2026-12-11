<script lang="ts">
	import H2 from '@components/H2.svelte';
	import Separator from '@components/Separator.svelte';
	import { f } from '$lib';

	export let title: string;
	export let subtitle: string;
	export let width = '';
	export let variant: 'section' | 'stat' = 'section';
</script>

<section class={f('{0} p-4 border border-button-light dark:border-button', width)}>
	<header>
		<H2 variant="page">{title}</H2>
		<p class="text-sm text-lesser-light dark:text-lesser">
			{subtitle}
		</p>
	</header>
	<Separator class="-mx-4 my-4" />
	<slot />
</section>
