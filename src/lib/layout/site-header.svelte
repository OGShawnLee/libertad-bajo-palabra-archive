<script lang="ts">
  import SiteLogo from "$lib/layout/site-logo.svelte";
  import SiteModeToggle from "$lib/layout/site-mode-toggle.svelte";
  import { Button } from "$lib/components/Button";

  export let variant: "dashboard" | "main" = "main"; 
</script>

<header class="fixed inset-x-0 z-10 bg-milleu-light dark:bg-milleu border-b border-button-light dark:border-button">
  <div class="wrapper flex items-center justify-between h-14">
    {#if variant === "main"}
      <div class="flex items-center gap-8">
        <SiteLogo variant="main" />
        <a href="/" class="link hidden md:inline">Inicio</a>
        <a href="/dashboard" class="link hidden md:inline">Dashboard</a>
      </div>
      <div class="flex items-center gap-2">
        <Button.Square icon="bxs-search" size="10" href="/search" label="Ir a Busqueda" />
        <Button.Square icon="bxs-file" size="10" href="/dashboard/editor" label="Crear Artículo" />
        <SiteModeToggle />
        <Button.Square icon="bxs-log-in-circle" size="10" href="/auth/sign-up" label="Iniciar Sesión" />
      </div>
      {/if}
      
      {#if variant ==="dashboard"}
      <div class="flex items-center gap-8">
        <div class="flex items-center gap-8">
          <SiteLogo variant="dashboard" />
          <a href="/" class="link hidden md:inline">Inicio</a>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <Button.Square icon="bxs-file" size="10" href="/dashboard/editor" label="Crear Artículo" />
        <SiteModeToggle />
        <Button.Square icon="bxs-log-in-circle" size="10" href="/auth/sign-up" label="Iniciar Sesión"/>
      </div>
    {/if}
  </div>
  {#if $$slots.default}
    <div class="wrapper h-14 flex items-center justify-between gap-12 overflow-x-auto">
      <slot />
    </div>
  {/if}
</header>