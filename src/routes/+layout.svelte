<script>
  import "virtual:uno.css";
  import "@unocss/reset/tailwind-compat.css";
  import { Header } from "$lib/layout";
</script>

<Header />

<div class="min-h-100vh">
  <div class="flex flex-col max-w-5xl mx-auto mt-24 mb-12">
    <slot />
  </div>
</div>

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
