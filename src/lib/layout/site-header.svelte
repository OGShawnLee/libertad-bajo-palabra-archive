<header class="fixed inset-x-0 bg-ground border-b border-button">
	<div class="wrapper h-14 flex items-center gap-8">
		<div>
			<span class="font-black text-2xl text-summit">LBP</span>
			<span class="text-3xl text-button">|</span>
			<span class="uppercase font-light text-2xl text-marque tracking-widest">Noticias</span>
		</div>
		<div class="site-header-link-group">
			<a class="site-header-link" href="/">Inicio</a>
			<a class="site-header-link" href="/dashboard">Dashboard</a>
		</div>
	</div>
	{#if $$slots.default}
		<div
			class="wrapper h-14 flex items-center justify-between gap-12 overflow-x-auto text-sm"
		>
			<slot />
		</div>
	{/if}
</header>
