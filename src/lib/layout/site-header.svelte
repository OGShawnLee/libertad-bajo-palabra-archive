<script lang="ts">
	import { CirclePlus, Search } from 'lucide-svelte';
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
			<form class="flex items-center gap-1.25" action="/search" method="get">
				<label class="sr-only" for="term">Termino de busqueda</label>
				<input class="textarea h-9" type="text" id="term" name="term" placeholder="Busqueda...">
				<button 
					class="button button--square button--main" 
					type="submit"
				>
					<Search />
				</button>
			</form>
			<a
				class="button button--square button--main"
				aria-label="Crear nueva noticia"
				title="Crear nueva noticia"
				href="/dashboard/article/create"
			>
				<CirclePlus />
			</a>
		</div>
	</div>
</header>
