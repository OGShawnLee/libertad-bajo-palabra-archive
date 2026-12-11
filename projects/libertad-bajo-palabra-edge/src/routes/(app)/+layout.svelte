<script>
	import "virtual:uno.css";
	import "@unocss/reset/tailwind-compat.css";
	import { SiteHeader } from "$lib/layout";
</script>

<SiteHeader />
<div class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl mx-auto py-24">
	<slot />
</div>
