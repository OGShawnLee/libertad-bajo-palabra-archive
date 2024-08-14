<script lang="ts">
	import SiteLogo from "@layout/site-logo.svelte";
	import SiteModeToggle from "@layout/site-mode-toggle.svelte";
	import SiteMenuLink from "@layout/site-menu-link.svelte";
	import { SiteButton } from "@layout/site-button";
	import { Button, Separator, Social } from "@components";
	import { Dialog } from "bits-ui";
	import { File, Home, LayoutDashboard, Menu, Search, X } from "lucide-svelte";
	import { UserState } from "@state";
	import { fade } from "svelte/transition";

	export let variant: "dashboard" | "main" = "main";

	const user = UserState.getContext();

	let open = false;
</script>

<!-- * MOBILE-MENU -->
<div class="sm:hidden">
	<Dialog.Root bind:open openFocus={null}>
		<Dialog.Trigger asChild let:builder>
			<Button.Square icon={Menu} size="size-10" label="Abrir Menu" builders={[builder]} />
		</Dialog.Trigger>
		<Dialog.Portal>
			<Dialog.Content
				class="fixed inset-x-0 inset-y-0 z-50 px-4 bg-ground-light dark:bg-ground overflow-y-auto overflow-x-hidden"
				transition={fade}
				transitionConfig={{ duration: 150 }}
			>
				<header class="h-14 flex items-center justify-between">
					<SiteLogo {variant} on:click={() => (open = false)} />
					<Dialog.Close asChild let:builder>
						<Button.Square icon={X} size="size-10" label="Cerrar Menu" builders={[builder]} />
					</Dialog.Close>
				</header>
				<div>
					<Social.Status on:click={() => (open = false)} />
					<Separator class="-mx-8" orientation="horizontal" />
					<div class="py-4 grid gap-4">
						<SiteMenuLink href="/" icon={Home} label="Inicio" on:click={() => (open = false)} />
						{#if $user}
							<SiteMenuLink
								href="/dashboard"
								icon={LayoutDashboard}
								label="Dashboard"
								on:click={() => (open = false)}
							/>
							<SiteMenuLink
								href="/dashboard/editor/article/start"
								icon={File}
								label="Editor"
								on:click={() => (open = false)}
							/>
						{/if}
					</div>
					<Separator class="-mx-8" orientation="horizontal" />
					<div class="py-4 grid gap-4">
						<SiteMenuLink
							href="/search"
							icon={Search}
							label="Busqueda"
							on:click={() => (open = false)}
						/>
						<SiteButton.SignInOut />
					</div>
					<Separator class="-mx-8" orientation="horizontal" />
					<div class="py-4 grid gap-4">
						<SiteModeToggle variant="options" />
					</div>
				</div>
			</Dialog.Content>
		</Dialog.Portal>
	</Dialog.Root>
</div>

<!-- * DESKTOP-MENU-CONTAINER -->
<div class="hidden sm:(flex gap-2)">
	<slot />
</div>
