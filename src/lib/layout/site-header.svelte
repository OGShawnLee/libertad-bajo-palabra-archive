<script lang="ts">
	import SiteLogo from '$lib/layout/site-logo.svelte';
	import SiteModeToggle from '$lib/layout/site-mode-toggle.svelte';
	import SiteMenu from './site-menu.svelte';
	import { Button, Social } from '$lib/components';
	import { SiteButton } from '$lib/layout/site-button';
	import { UserState } from '$lib/state';

	export let variant: 'dashboard' | 'main' = 'main';
	export let wrapper: 'wrapper' | 'wrapper-wide' = 'wrapper';

	const user = UserState.getContext();
</script>

<header
	class="fixed inset-x-0 z-10 bg-milleu-light dark:bg-milleu border-b border-button-light dark:border-button"
>
	<div
		class="{wrapper} px-4 h-14 flex items-center justify-between"
		class:sm:px-0={wrapper !== 'wrapper-wide'}
	>
		{#if variant === 'main'}
			<div class="flex items-center gap-8">
				<SiteLogo variant="main" />
				<a href="/" class="link hidden text-sm sm:inline">Inicio</a>
				{#if $user}
					<a href="/dashboard" class="link hidden text-sm sm:inline">Dashboard</a>
				{/if}
			</div>
			<SiteMenu variant="main">
				<Button.Square icon="bxs-search" size="10" href="/search" label="Ir a Busqueda" />
				{#if $user}
					<Button.Square
						icon="bxs-file"
						size="10"
						href="/dashboard/editor"
						label="Crear Artículo"
					/>
				{/if}
				<SiteModeToggle />
				<SiteButton.SignInOut square />
				<Social.Status variant="desktop" />
			</SiteMenu>
		{/if}

		{#if variant === 'dashboard'}
			<div class="flex items-center gap-8">
				<div class="flex items-center gap-8">
					<SiteLogo variant="dashboard" />
					<a href="/dashboard" class="link hidden text-sm sm:inline">Inicio</a>
					<a href="/" class="link hidden text-sm sm:inline">Noticias</a>
				</div>
			</div>
			<SiteMenu variant="dashboard">
				<Button.Square icon="bxs-file" size="10" href="/dashboard/editor" label="Crear Artículo" />
				<SiteModeToggle />
				<SiteButton.SignInOut square />
				<Social.Status variant="desktop" />
			</SiteMenu>
		{/if}
	</div>
	{#if $$slots.default}
		<div
			class="wrapper h-14 px-4 sm:px-0 flex items-center justify-between gap-12 overflow-x-auto text-sm"
		>
			<slot />
		</div>
	{/if}
</header>
