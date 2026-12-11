<script lang="ts">
	import { enhance } from "$app/forms";
	import { FilePlus, Search } from "lucide-svelte";
</script>

<header
	class="fixed inset-x-0 top-0 z-10 h-16 bg-white/80 backdrop-filter backdrop-blur-sm border-b-2 border-neutral-200"
>
	<div class="px-4 sm:max-w-xl sm:px-0 md:max-w-2xl lg:max-w-4xl h-full mx-auto flex items-center justify-between">
		<a class="text-2xl text-black font-bold font-lora" href="/"> Libertad Bajo Palabra </a>
		<div class="flex items-center gap-3">
			<form class="flex items-center gap-1.25" action="/search" method="get">
				<label class="sr-only" for="term">Termino de busqueda</label>
				<input class="input h-9" type="text" id="term" name="term" placeholder="Busqueda...">
				<button 
					class="size-9 grid place-content-center bg-slate-800 outline-none border-2 border-transparent rounded-md text-white focus:bg-blue-100 focus:border-blue-300 focus:text-blue-600" 
					type="submit"
				>
					<Search />
				</button>
			</form>
			<a
				class="size-9 grid place-content-center bg-neutral-100 outline-none border-2 border-transparent rounded-md text-neutral-700 focus:bg-blue-100 focus:border-blue-300 focus:text-blue-600"
        aria-label="Crear nueva noticia"
        title="Crear nueva noticia"
				href="/dashboard/article/create"
			>
				<FilePlus />
			</a>
		</div>
	</div>
</header>
