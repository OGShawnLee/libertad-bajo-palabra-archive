<script lang="ts">
	import { CirclePlus } from 'lucide-svelte';
</script>

<header class="fixed inset-x-0 top-0 z-10 h-16 bg-white/90 backdrop-filter backdrop-blur-sm shadow-md">
	<div
		class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl h-full mx-auto flex items-center gap-12"
	>
		<a class="uppercase text-2xl text-black font-roboto tracking-widest" href="/"> 
			<span class="font-black"> LBP </span>
			<span class="text-neutral-600"> | </span>
			<span class="text-blue-600"> Dashboard </span>
		</a>
    <nav class="flex items-center gap-3">
      <a class="dashboard-link" href="/dashboard/articles">
        Articulos
      </a>
      <a class="dashboard-link" href="/dashboard/drafts">
        Borradores
      </a>
    </nav>
    <a
      class="button button--square button--main ml-auto"
      aria-label="Crear nueva noticia"
      title="Crear nueva noticia"
      href="/dashboard/article/create"
    >
      <CirclePlus />
    </a>
  </div>
</header>

<slot/>