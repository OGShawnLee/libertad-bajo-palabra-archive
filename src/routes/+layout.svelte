<script>
  import "virtual:uno.css";
  import "@unocss/reset/tailwind-compat.css";
</script>

<slot />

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
