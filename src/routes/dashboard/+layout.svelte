<script lang="ts">
  import { CirclePlus, PanelTopOpen, PanelTopClose } from 'lucide-svelte';
  import { DashboardLink } from "$lib/components"
  import { Dialog, DialogContent } from "malachite-ui"

  function hideScrollbar() {
    document.body.style.overflow = 'hidden';
    return {
      destroy() {
        document.body.style.overflow = '';
      }
    }
  }

	const links = [
		{ pathname: '/dashboard/articles', title: 'Articulos' },
		{ pathname: '/dashboard/drafts', title: 'Borradores' }
	];

  let open = false;
</script>

<header
	class="fixed inset-x-0 top-0 z-5 h-16 bg-white/90 backdrop-filter backdrop-blur-sm shadow-md"
>
	<div
		class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl h-full mx-auto flex items-center justify-between"
	>
    <div class="flex flex-items-center gap-12">
    <a class="uppercase text-2xl text-black font-roboto tracking-widest" href="/">
      <span class="font-black"> LBP </span> 
			<span class="text-neutral-600"> | </span>
			<span class="text-blue-600"> Dashboard </span>
		</a>
		<nav class="hidden sm:flex items-center gap-1.25">
			{#each links as link (link.pathname)}
        <DashboardLink href={link.pathname} title={link.title} variant="header" />
			{/each}
		</nav>
  </div>
		<a
			class="hidden sm:grid button button--square button--main ml-auto"
			aria-label="Crear nueva noticia"
			title="Crear nueva noticia"
			href="/dashboard/article/create"
		>
			<CirclePlus />
		</a>
    <button class="sm:hidden button button--square button--side" on:click={() => open = !open}>
      <PanelTopOpen />
    </button>
	</div>
</header>

<Dialog bind:open let:close>
  <DialogContent class="fixed inset-0 z-10 bg-slate-950/85 backdrop-filter backdrop-blur-sm" use={[hideScrollbar]}>
    <div class="px-4 grid gap-3">
      <div class="h-16 w-full flex items-center justify-between">
        <span class="uppercase text-2xl text-white font-roboto tracking-widest">
        <span class="font-black"> LBP </span>
        <span class="text-slate-300"> | </span>
        <span class="text-blue-300"> Dashboard </span>
      </span>
      <button 
        class="button button--square bg-slate-600 text-slate-100 focus:(bg-transparent text-white ring-2 ring-white) hover:(bg-slate-700)"
        aria-label="Cerrar panel"
        on:click={close}
      >
        <PanelTopClose />
      </button>
    </div>
    <nav class="flex flex-col">
      {#each links as link (link.pathname)}
        <DashboardLink href={link.pathname} title={link.title} variant="dialog" />
      {/each}
      <DashboardLink href="/dashboard/article/create" title="Crear nueva noticia" variant="dialog" />
    </nav>
  </div>
  </DialogContent>
</Dialog>

<slot />
