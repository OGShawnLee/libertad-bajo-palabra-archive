<script lang="ts">
	import Separator from '@components/Separator.svelte';

	export let count: number;
	export let title: string;
</script>

<section class="p-4 border border-button-light dark:border-button">
	<header>
		<h3 class="heading heading--3">{title}</h3>
	</header>
	<Separator class="-mx-4 my-4" />
	<p class="text-5xl font-black text-summit-light dark:text-summit">
		{count}
	</p>
</section>