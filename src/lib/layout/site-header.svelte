<script lang="ts">
	import SiteLogo from '$lib/layout/site-logo.svelte';
	import SiteModeToggle from '$lib/layout/site-mode-toggle.svelte';
	import SiteMenu from './site-menu.svelte';
	import { Button } from '$lib/components';

	export let variant: 'dashboard' | 'main' = 'main';
</script>

<header
	class="fixed inset-x-0 z-10 bg-milleu-light dark:bg-milleu border-b border-button-light dark:border-button"
>
	<div class="wrapper flex items-center justify-between h-14">
		{#if variant === 'main'}
			<div class="flex items-center gap-8">
				<SiteLogo variant="main" />
				<a href="/" class="link hidden text-sm sm:inline">Inicio</a>
				<a href="/dashboard" class="link hidden text-sm sm:inline">Dashboard</a>
			</div>
			<SiteMenu variant="main">
				<Button.Square icon="bxs-search" size="10" href="/search" label="Ir a Busqueda" />
				<Button.Square icon="bxs-file" size="10" href="/dashboard/editor" label="Crear Artículo" />
				<SiteModeToggle />
				<Button.Square
					icon="bxs-log-in-circle"
					size="10"
					href="/auth/sign-up"
					label="Iniciar Sesión"
				/>
			</SiteMenu>
		{/if}

		{#if variant === 'dashboard'}
			<div class="flex items-center gap-8">
				<div class="flex items-center gap-8">
					<SiteLogo variant="dashboard" />
					<a href="/" class="link hidden text-sm sm:inline">Inicio</a>
				</div>
			</div>
			<SiteMenu variant="dashboard">
				<Button.Square icon="bxs-file" size="10" href="/dashboard/editor" label="Crear Artículo" />
				<SiteModeToggle />
				<Button.Square
					icon="bxs-log-in-circle"
					size="10"
					href="/auth/sign-up"
					label="Iniciar Sesión"
				/>
			</SiteMenu>
		{/if}
	</div>
	{#if $$slots.default}
		<div class="wrapper h-14 flex items-center justify-between gap-12 overflow-x-auto text-sm">
			<slot />
		</div>
	{/if}
</header>
