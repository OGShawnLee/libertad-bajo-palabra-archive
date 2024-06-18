<script lang="ts">
	import { CirclePlus } from 'lucide-svelte';
</script>

<header class="fixed inset-x-0 top-0 z-10 h-16 bg-white/90 backdrop-filter backdrop-blur-sm shadow-md">
	<div
		class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl h-full mx-auto flex items-center justify-between"
	>
		<a class="uppercase text-2xl text-black font-roboto tracking-widest" href="/"> 
			<span class="font-black"> LBP </span>
			<span class="text-neutral-600"> | </span>
			<span class="text-blue-600"> Noticias </span>
		</a>
		<div class="flex items-center gap-3">
			<a
				class="button button--square button--main"
				aria-label="Crear nueva noticia"
				title="Crear nueva noticia"
				href="/dashboard/article/create"
			>
				<CirclePlus />
				<!-- Nueva noticia -->
			</a>
			<!-- <a
				class="px-6 py-3 flex items-center gap-1.25 bg-orange-900 rounded-md uppercase text-xs text-white font-medium font-roboto tracking-widest outline-none focus:(bg-orange-600 ring-2 ring-orange-300) hover:bg-orange-300"
				aria-label="Crear nueva noticia"
				title="Crear nueva noticia"
				href="/dashboard/article/create"
			>
			<span>

				Nueva noticia
			</span>
				<CirclePlus size={22}/>
			</a> -->
		</div>
	</div>
</header>
