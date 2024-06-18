<script>
	import { ArticleSchema } from '$lib/schema';
	import { TextArea } from '$lib/components';
	import { X } from 'lucide-svelte';
	import { superForm as useSuperForm } from 'sveltekit-superforms';
	import { valibot } from 'sveltekit-superforms/adapters';
	import { Field } from 'formsnap';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibot(ArticleSchema)
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Creando nueva noticia - LBP Noticias</title>
</svelte:head>

<div class="min-h-screen md:py-24 md:grid place-content-center bg-light-600">
	<main class="min-h-screen md:min-h-auto md:min-w-2xl mx-auto bg-white rounded-md shadow-md">
		<header class="px-4 md:px-8 p-6 flex items-center justify-between border-b-3 border-blue-300">
			<h1 class="md:text-2xl text-black uppercase font-roboto font-medium tracking-widest">
				Creando nueva noticia
			</h1>
			<a class="button button--square button--side" href="/">
				<X />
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
						minlength={256}
						bind:value={$input.content}
					/>
				</Field>
			</div>
			<footer class="flex flex-col md:flex-row gap-4.5">
				<button 
					class="w-full button button--rectangle button--main button--text" 
					type="submit"
					formaction="?/publish"
				>
					Continuar
				</button>
				<button 
					class="w-full button button--rectangle button--side button--text" 
					type="submit"
					formaction="?/draft"
				>
					Guardar como borrador
				</button>
			</footer>
		</form>
	</main>
</div>
