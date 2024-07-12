<script>
  import { SiteHeader, SiteHeaderLink } from "$lib/layout";
  import { Separator } from "$lib/components";
</script>

<SiteHeader>
  <div class="flex gap-6">
    <SiteHeaderLink href="/articles" text="Avenida Principal" />
    <SiteHeaderLink href="/columns" text="Opinion" />
    <a class="link" href="/articles">Politica</a>
    <a class="link" href="/articles">Crimen</a>
    <a class="link" href="/articles">Deportes</a>
    <a class="link" href="/articles">Cultura</a>
    <a class="link" href="/articles">Economia</a>
    <a class="link" href="/articles">Tecnología</a>
  </div>
  <Separator class="block lg:hidden" />
  <div class="flex gap-6">
    <a class="link" href="/articles">Local</a>
    <a class="link" href="/articles">Estatal</a>
    <a class="link" href="/articles">Nacional</a>
    <a class="link" href="/articles">Internacional</a>
  </div>
</SiteHeader>

<div class="wrapper pt-35 pb-14">
  <slot/>
</div>
