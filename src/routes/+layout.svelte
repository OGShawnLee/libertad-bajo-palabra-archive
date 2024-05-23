<script>
  import "virtual:uno.css";
  import "@unocss/reset/tailwind-compat.css";
	import { Toaster } from '$lib/layout';
	import { client, user } from "$lib/state"
	
	export let data;

	$: user.set(data.user);
	$: client.set(data.client);
</script>

<slot />

<Toaster />

<style>
  :global(html) {
    font-family: 'Merryweather', serif;
  }

  /* Cool Scrollbar */

	:global(::-webkit-scrollbar) {
		width: 0.75rem;
		/* min-width: 0.5rem; */
		@apply bg-neutral-200;
	}

	:global(::-webkit-scrollbar-thumb) {
		@apply bg-neutral-400;
	}

	:global(::-webkit-scrollbar-thumb:hover) {
		@apply bg-neutral-500;
	}
</style>
