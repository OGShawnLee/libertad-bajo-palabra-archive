<script lang="ts">
  import { SiteLogo, SiteRoundedBars, ThemeToggle } from "$lib/components";
</script>

<header class="fixed-header">
	<div class="wrapper">
		<div class="h-14 flex items-center justify-between">
			<div class="flex items-center gap-9">
				<SiteLogo title="Dashboard" />
        <div class="flex items-center gap-4.5">
          <a class="link" href="/">Inicio</a>
          <a class="link" href="/dashboard/editor">Editor</a>
        </div>
			</div>
			<ThemeToggle />
		</div>
	</div>
</header>

<SiteRoundedBars top="top-14" />

<div class="wrapper pt-28 pb-14">
  <slot />
</div>