<script>
	import SiteModeToggle from './site-mode-toggle.svelte';
</script>

<header class="fixed inset-x-0 bg-milleu-light dark:bg-milleu border-b border-button-light dark:border-button">
	<div class="wrapper h-14 flex items-center justify-between">
		<div class="flex gap-8">
			<a href="/">
				<span class="font-black text-2xl text-summit-light dark:text-summit">LBP</span>
				<span class="text-3xl text-button-light dark:text-button">|</span>
				<span class="uppercase font-light text-2xl text-marque-light dark:text-marque tracking-widest">Noticias</span>
			</a>
			<div class="site-header-link-group hidden sm:flex">
				<a class="site-header-link" href="/">Inicio</a>
				<a class="site-header-link" href="/dashboard">Dashboard</a>
			</div>
		</div>
		<SiteModeToggle />
	</div>
	{#if $$slots.default}
		<div class="wrapper h-14 flex items-center justify-between gap-12 overflow-x-auto text-sm">
			<slot />
		</div>
	{/if}
</header>
