<script lang="ts">
  import Button from "$lib/components/Button.svelte";
  import SiteLogo from "$lib/layout/site-logo.svelte";
  import SiteModeToggle from "$lib/layout/site-mode-toggle.svelte";

  export let variant: "dashboard" | "main" = "main"; 
</script>

<header class="fixed inset-x-0 z-10 bg-milleu-light/95 dark:bg-milleu/95 border-b border-button-light dark:border-button">
  <div class="wrapper flex items-center justify-between h-14">
    {#if variant === "main"}
      <div class="flex items-center gap-8">
        <SiteLogo variant="main" />
        <a href="/" class="link hidden md:inline">Inicio</a>
      </div>
      <div class="flex items-center gap-2">
        <Button variant="square" size="size-10" icon="bxs-search" href="/search" darker/>
        <Button variant="square" size="size-10" icon="bxs-file" href="/dashboard" darker/>
        <SiteModeToggle />
        <Button variant="square" size="size-10" icon="bxs-log-in-circle" href="/auth/sign-up" darker/>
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
        <Button variant="square" size="size-10" icon="bxs-file" href="/dashboard" darker/>
        <SiteModeToggle />
        <Button variant="square" size="size-10" icon="bxs-log-in-circle" href="/auth/sign-up" darker/>
      </div>
    {/if}
  </div>
  {#if $$slots.default}
    <div class="wrapper h-14 flex items-center justify-between gap-12 overflow-x-auto">
      <slot />
    </div>
  {/if}
</header>