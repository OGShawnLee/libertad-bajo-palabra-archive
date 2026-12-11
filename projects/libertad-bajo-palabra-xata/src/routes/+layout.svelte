<script>
  import "virtual:uno.css";
  import "@unocss/reset/tailwind-compat.css";
</script>

<slot />

<style>
  :global(body) {
    @apply text-neutral-950 font-roboto;
  }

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