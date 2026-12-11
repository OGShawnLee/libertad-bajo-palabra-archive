<script lang="ts">
	import { FileText, NotebookPen, NotepadTextDashed, X } from 'lucide-svelte';
</script>

<div class="grid grid-cols-12">
	<div class="col-span-3 sticky top-0 h-screen bg-neutral-100">
		<header class="h-24 px-6 flex items-center justify-between border-b-3 border-neutral-200">
			<span class="text-2xl text-black uppercase font-semibold font-roboto tracking-widest">
				Dashboard
			</span>
			<a
				class="size-9 grid place-content-center bg-neutral-100 outline-none border-2 border-transparent rounded-md text-neutral-600 focus:border-neutral-300 focus:bg-neutral-100"
				href="/"
			>
				<X class="text-neutral-600" />
			</a>
		</header>
		<nav class="grid gap-3 uppercase">
			<div class="p-3 grid gap-3">
				<a
					class="px-3 py-2.25 flex items-center gap-3 outline-none bg-neutral-50 border-2 border-transparent rounded-md focus:bg-neutral-100 focus:border-neutral-300 hover:bg-neutral-50"
					href="/dashboard/articles"
				>
					<FileText />
					<span class="font-semibold text-sm"> Articulos </span>
				</a>
				<a
					class="px-3 py-2.25 flex items-center gap-3 outline-none bg-neutral-50 border-2 border-transparent rounded-md focus:bg-neutral-100 focus:border-neutral-300 hover:bg-neutral-50"
					href="/dashboard/drafts"
				>
					<NotepadTextDashed />
					<span class="font-semibold text-sm"> Borradores </span>
				</a>
			</div>
			<div class="w-full h-0.5 bg-neutral-200" role="separator" />
			<div class="p-3 grid gap-3">
				<a
					class="px-3 py-2.25 flex items-center gap-3 outline-none bg-neutral-50 border-2 border-transparent rounded-md focus:bg-neutral-100 focus:border-neutral-300 hover:bg-neutral-50"
					href="/dashboard/article/create"
				>
					<NotebookPen />
					<span class="font-semibold text-sm"> Crear noticia </span>
				</a>
			</div>
		</nav>
	</div>
	<main class="col-span-9">
		<slot />
	</main>
</div>
