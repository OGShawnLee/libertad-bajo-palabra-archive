<script>
	import { ArticleSchema } from "$lib/schema";
	import { Input, TextArea, Uploader } from "$lib/components";
	import { X } from "lucide-svelte";
	import { fileProxy, superForm as useSuperForm } from "sveltekit-superforms";
	import { valibot } from "sveltekit-superforms/adapters";
	import { Field } from "formsnap";

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibot(ArticleSchema)
	});

	const { form: input, enhance, errors, submitting } = form;
	const file = fileProxy(form, "image");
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
		<form
			class="pt-6 px-4 md:px-8 pb-8 grid gap-9"
			method="post"
			enctype="multipart/form-data"
			use:enhance
		>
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
				<div class="grid grid-cols-2 gap-4.5">
					<Uploader bind:files={$file} errors={$errors.image} />
					<div class="grid gap-4.5">
						<Field {form} name="image-src" let:constraints>
							<Input
								{constraints}
								title="Fuente"
								name="image-src"
								placeholder="¿De dónde proviene la imagen?"
								minlength={3}
								maxlength={64}
								bind:value={$input["image-src"]}
							/>
						</Field>
						<Field {form} name="image-description" let:constraints>
							<TextArea
								{constraints}
								title="Descripción"
								name="image-description"
								placeholder="¿Qué se muestra en la imagen?"
								minlength={6}
								maxlength={256}
								bind:value={$input["image-description"]}
							/>
						</Field>
					</div>
				</div>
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
					class="w-full button button--rectangle {$submitting
						? 'button--main--disabled'
						: 'button--main'} button--text"
					type="submit"
					formaction="?/publish"
					aria-disabled={$submitting}
					disabled={$submitting}
				>
					Continuar
				</button>
				<button
					class="w-full button button--rectangle {$submitting
						? 'button--side--disabled'
						: 'button--side'} button--text"
					type="submit"
					formaction="?/draft"
					aria-disabled={$submitting}
					disabled={$submitting}
				>
					Guardar como borrador
				</button>
			</footer>
		</form>
	</main>
</div>
