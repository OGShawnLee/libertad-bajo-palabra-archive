<script lang="ts">
	import Separator from '@components/Separator.svelte';
	import { f } from '$lib';

	export let title: string;
	export let subtitle: string;
	export let width = '';
</script>

<section class={f('{0} p-4 border border-button-light dark:border-button', width)}>
	<header>
		<h1 class="heading heading--2">{title}</h1>
		<p class="text-sm text-lesser">
			{subtitle}
		</p>
	</header>
	<Separator class="-mx-4 my-4" />
	<slot />
</section>