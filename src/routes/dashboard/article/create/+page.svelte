<script>
	import { ArticleSchema } from '$lib/schema';
	import { TextArea } from '$lib/components';
	import { CirclePlus, X } from 'lucide-svelte';
	import { superForm as useSuperForm } from 'sveltekit-superforms';
	import { valibot } from 'sveltekit-superforms/adapters';
	import { Control, Field, FieldErrors, Label } from 'formsnap';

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
				<button class="w-full button button--rectangle button--main button--text" type="submit">
					Continuar
				</button>
				<button class="w-full button button--rectangle button--side button--text" type="submit">
					Guardar como borrador
				</button>
				<!-- <button
					class="w-full px-8 py-3 bg-blue-100 outline-none border-2 border-transparent rounded-md uppercase text-sm tracking-widest font-semibold text-blue-600 focus:border-blue-300 focus:bg-blue-100"
					type="submit"
					formaction="?/publish"
				>
					Continuar
				</button> -->
				<!-- <button
					class="w-full px-8 py-3 bg-neutral-100 outline-none border-2 border-transparent rounded-md uppercase text-sm tracking-widest font-semibold text-neutral-600 focus:border-neutral-300 focus:bg-neutral-100"
					type="submit"
					formaction="?/draft"
				>
					Guardar como borrador
				</button> -->
			</footer>
		</form>
	</main>
</div>

<!-- <div class="min-h-screen grid place-content-center bg-black font-roboto">
	<main class="min-w-3xl text-white">
		<header class="h-24 px-8 flex items-center justify-between border-b-2 border-dark-900">
			<h1 class="uppercase font-roboto font-semibold text-2xl tracking-wide">Creando nueva noticia</h1>
		</header>
		<form class="p-6" method="post" use:enhance>
			<div class="grid gap-4.5">
				<div>
					<Field {form} name="title" let:constraints>
						<Control let:attrs>
							<Label class="text-sm font-roboto">Titulo</Label>
							<textarea
								{...constraints}
								{...attrs}
                cols={10}
                rows={1}
								placeholder="¿Cuál sera el titulo de la noticia?"
								bind:value={$input.title}
								class="px-3 py-1.75 w-full bg-dark-800 text-white border-2 border-dark-900"
							/>
							<FieldErrors />
						</Control>
					</Field>
				</div>
				<div>
					<Field {form} name="content" let:constraints>
						<Control let:attrs>
							<Label class="font-roboto font-medium">Contenido</Label>
							<textarea
								{...constraints}
								{...attrs}
                cols={10}
                rows={1}
								placeholder="¿Cuál sera el contenido de la noticia?"
								bind:value={$input.content}
								class="px-3 py-1.75 w-full bg-dark-800 text-white border-2 border-dark-900"
							/>
							<FieldErrors />
						</Control>
					</Field>
				</div>
			</div>
			<button
				class="mt-4.5 w-full px-6 py-3 uppercase font-semibold text-xs text-black tracking-widest"
				type="submit"
			>
				Continuar
			</button>
		</form>
	</main>
</div> -->
