<script lang="ts">
  import SiteLogo from "$lib/layout/site-logo.svelte"
	import { Button, H1, Separator } from "$lib/components";

  export let variant: "sign-in" | "sign-up";
</script>

<div class="sm:(min-h-screen grid place-content-center)">
	<main
		class="min-h-screen py-8 p-4 bg-ground-light dark:bg-ground dark:border-button sm:(min-h-fit w-lg p-8 border border-button-light)"
	>
		<header class="flex items-center justify-between">
			<H1 variant="auth-page">
				<span class="flex items-center gap-1">
					{ variant === "sign-in" ? "Acceda" : "Unase" } a <SiteLogo variant="inline" />
				</span>
			</H1>
			<Button.Square size="10" icon="bx-arrow-back" href="/" label="Salir" />
		</header>
		<Separator class="-mx-4 sm:-mx-8 mt-8 mb-4" orientation="horizontal" />
		<slot />
	</main>
</div>
