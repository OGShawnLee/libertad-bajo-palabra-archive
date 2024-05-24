<script lang="ts">
	import { SiteSearchInput } from "$lib/layout";
	import { Dialog, DialogContent } from "malachite-ui";
	import { FilePlus, Search, UserCircle } from "lucide-svelte";
	import { user } from "$lib/state";

	let open = false;
</script>

<header
	class="fixed inset-x-0 top-0 z-10 h-16 bg-white/80 backdrop-filter backdrop-blur-sm border-b-2 border-neutral-200"
>
	<div class="md:max-w-4xl xl:max-w-5xl h-full mx-auto flex items-center justify-between">
		<a class="text-2xl font-bold font-merry" href="/"> Libertad Bajo Palabra </a>
		<div class="flex items-center gap-4">
			<a
				aria-label="Nueva Noticia"
				class="button-square"
				href="/dashboard/news/create"
				title="Nueva Noticia"
			>
				<FilePlus size={22} />
			</a>
			<a
				aria-label="Busqueda de Noticias"
				class="button-square"
				href="/search"
				title="Busqueda de Noticias"
				on:click|preventDefault={() => (open = !open)}
			>
				<Search size={22} />
			</a>
			{#if $user}
				<a
					aria-label="Cerrar Sesión"
					class="button-rectangle"
					href="/auth/sign-out"
					title="Cerrar Sesión"
				>
					<span class="text-medium font-inter">
						{$user.user_metadata.name}
					</span>
					<UserCircle />
				</a>
			{:else}
				<a
					aria-label="Iniciar sesión"
					class="button-square"
					href="/auth/sign-in"
					title="Iniciar Sesión"
				>
					<UserCircle />
				</a>
			{/if}
		</div>
	</div>
</header>

<Dialog
	class="fixed inset-x-0 top-16 z-20 bg-white/80 backdrop-filter backdrop-blur-sm border-b-2 border-neutral-200"
	bind:open
>
	<DialogContent class="md:max-w-4xl xl:max-w-5xl mx-auto h-16 flex items-center">
		<SiteSearchInput />
	</DialogContent>
</Dialog>
