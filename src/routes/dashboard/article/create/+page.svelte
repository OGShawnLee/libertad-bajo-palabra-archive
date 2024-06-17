<script>
	import { X } from 'lucide-svelte';
	import { Field } from 'formsnap';
	import { TextArea } from '$lib/components';
	import { ArticleSchema } from '$lib/schema';
	import { superForm as useSuperForm } from 'sveltekit-superforms';
	import { valibotClient } from 'sveltekit-superforms/adapters';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibotClient(ArticleSchema)
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Creando nueva noticia - Libertad Bajo Palabra</title>
</svelte:head>

<div class="min-h-screen md:py-24 md:grid place-content-center bg-neutral-200">
	<main class="min-h-screen md:min-h-auto md:min-w-2xl mx-auto bg-white rounded-md shadow-md">
		<header class="px-4 md:px-8 p-6 flex items-center justify-between border-b-3 border-blue-300">
			<h1 class="md:text-2xl text-black uppercase font-semibold font-roboto tracking-widest">
				Creando nueva noticia
			</h1>
			<a
				class="size-9 grid place-content-center bg-neutral-100 outline-none border-2 border-transparent rounded-md text-neutral-600 focus:border-neutral-300 focus:bg-neutral-100"
				href="/"
			>
				<X class="text-neutral-600" />
			</a>
		</header>
		<form class="pt-6 px-4 md:px-8 pb-8 grid gap-9" method="post" use:enhance>
			<div class="grid gap-4.5">
				<Field {form} name="title" let:constraints>
					<TextArea
						{constraints}
						title="Titulo"
						name="title"
						placeholder="¿Cuál es el titulo de la noticia?"
						maxlength={256}
						minlength={16}
						bind:value={$input.title}
						/>
					</Field>
				<Field {form} name="content" let:constraints>
					<TextArea
						{constraints}
						title="Contenido"
						name="content"
						placeholder="¿Qué quieres contar en la noticia?"
						maxlength={4096}
						minlength={512}
						bind:value={$input.content}
					/>
				</Field>
			</div>
			<footer class="flex flex-col md:flex-row gap-4.5">
				<button
					class="w-full px-8 py-3 bg-blue-100 outline-none border-2 border-transparent rounded-md uppercase text-sm tracking-widest font-semibold text-blue-600 focus:border-blue-300 focus:bg-blue-100"
					type="submit"
					formaction="?/publish"
				>
					Continuar
				</button>
				<button
					class="w-full px-8 py-3 bg-neutral-100 outline-none border-2 border-transparent rounded-md uppercase text-sm tracking-widest font-semibold text-neutral-600 focus:border-neutral-300 focus:bg-neutral-100"
					type="submit"
					formaction="?/draft"
				>
					Guardar como borrador
				</button>
			</footer>
		</form>
	</main>
</div>
