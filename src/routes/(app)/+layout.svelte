<script>
  import { SiteHeader } from "@layout";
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