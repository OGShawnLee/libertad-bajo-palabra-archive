<script lang="ts">
	import SiteMenu from "./site-menu.svelte";
	import SiteModeToggle from "./site-mode-toggle.svelte";
	import SiteLogo from "./site-logo.svelte";
	import { SiteButton } from "./site-button";
	import { Button, Social } from "@components";
	import { UserState } from "@state";
	import { File, Search } from "lucide-svelte";

	export let variant: "dashboard" | "public" = "public";

	const user = UserState.getContext();
</script>

<header
	class="fixed inset-x-0 z-10 bg-milleu-light dark:bg-milleu border-b border-button-light dark:border-button"
>
	<div class="wrapper h-14 flex items-center justify-between">
		{#if variant === "public"}
			<div class="flex gap-8">
				<SiteLogo variant="main" />
				<div class="site-header-link-group hidden sm:flex">
					<a class="site-header-link" href="/">Inicio</a>
					{#if $user}
						<a class="site-header-link" href="/dashboard">Dashboard</a>
					{/if}
				</div>
			</div>
			<SiteMenu>
				<Button.Square size="size-10" icon={Search} label="Ir a Busqueda" href="/search" />
				{#if $user}
					<Button.Square size="size-10" icon={File} label="Crear un Artículo" href="/dashboard/editor/start" />
				{/if}
				<SiteModeToggle />
				<SiteButton.SignInOut square />
				<Social.Status variant="desktop" />
			</SiteMenu>
		{/if}
		{#if variant === "dashboard"}
			<div class="flex items-center gap-8">
				<div class="flex items-center gap-8">
					<SiteLogo variant="dashboard" />
					<a href="/dashboard" class="link hidden text-sm sm:inline">Inicio</a>
					<a href="/" class="link hidden text-sm sm:inline">Sitio Principal</a>
				</div>
			</div>
			<SiteMenu variant="dashboard">
				{#if $user}
					<Button.Square size="size-10" icon={File} label="Crear un Artículo" href="/dashboard/editor/start" />
				{/if}
				<SiteModeToggle />
				<SiteButton.SignInOut square />
				<Social.Status variant="desktop" />
			</SiteMenu>
		{/if}
	</div>
	{#if $$slots.default}
		<div class="wrapper h-14 flex items-center justify-between gap-12 overflow-x-auto text-sm">
			<slot />
		</div>
	{/if}
</header>
