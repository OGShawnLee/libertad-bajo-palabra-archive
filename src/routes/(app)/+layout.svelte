<script>
	import { SiteHeader, SiteLogo } from "@layout";
</script>

<SiteHeader>
	<div class="site-header-link-group">
		<a class="site-header-link" href="/articles">Avenida Principal</a>
		<a class="site-header-link" href="/articles"> Opinion </a>
		<a class="site-header-link" href="/articles">Politica</a>
		<a class="site-header-link" href="/articles">Crimen</a>
		<a class="site-header-link" href="/articles">Deportes</a>
		<a class="site-header-link" href="/articles">Cultura</a>
		<a class="site-header-link" href="/articles">Economia</a>
		<a class="site-header-link" href="/articles">Tecnología</a>
	</div>
	<!-- <Separator class="block lg:hidden" /> -->
	<div class="site-header-link-group">
		<a class="site-header-link" href="/articles">Local</a>
		<a class="site-header-link" href="/articles">Estatal</a>
		<a class="site-header-link" href="/articles">Nacional</a>
		<a class="site-header-link" href="/articles">Internacional</a>
	</div>
</SiteHeader>

<div class="wrapper-body pt-35 pb-14">
	<slot />
</div>

<footer class="py-4 border-t border-button-light dark:border-button">
	<div class="wrapper">
		<div class="grid gap-8">
			<SiteLogo variant="main" />
			<div>
				<span class="flex items-center gap-1 text-xs text-lesser">
					<span>
						Developed with 
					</span>
					<i class="bx bxs-heart text-rose-600 dark:text-rose-400 text-lg animate-pulse"></i> 
					<span>
						by <a href="https://github.com/OGShawnLee" class="link text-common-light dark:text-common font-medium">OGShawnLee</a>
					</span>
				</span>
			</div>
		</div>
	</div>
</footer>
