<script>
	import 'virtual:uno.css';
	import '@unocss/reset/tailwind-compat.css';
</script>

<div class="min-h-screen bg-light-300 font-roboto text-neutral-700">
	<slot />
</div>

<style>
	  :global(::-webkit-scrollbar) {
		width: 0.75rem;
		/* min-width: 0.5rem; */
		@apply bg-neutral-200;
	}

	:global(::-webkit-scrollbar-thumb) {
		@apply bg-neutral-400;
	}

	:global(::-webkit-scrollbar-thumb:hover) {
		@apply bg-blue-600;
	}
</style>