<script lang="ts">
  import SiteLogo from "$lib/layout/site-logo.svelte"
	import { Button, H1 } from "$lib/components";

  export let variant: "sign-in" | "sign-up";
</script>

<div class="sm:(min-h-screen grid place-content-center)">
	<main
		class="min-h-screen pt-14 p-4 flex flex-col gap-10 bg-ground-light dark:bg-ground dark:border-button sm:(min-h-fit w-lg p-8 border border-button-light)"
	>
		<header class="flex items-start justify-between">
			<H1 variant="page">
				<span class="flex items-center gap-2">
					{ variant === "sign-in" ? "Acceda" : "Unase" } a <SiteLogo variant="inline" />
				</span>
			</H1>
			<Button variant="square" size="size-10" icon="bx-arrow-back" href="/" darker />
		</header>
		<slot />
	</main>
</div>
