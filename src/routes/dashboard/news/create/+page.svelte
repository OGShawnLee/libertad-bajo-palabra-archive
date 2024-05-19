<script>
	import { Heading, TextArea } from '$lib/components';
	import { superForm as useSuperForm } from 'sveltekit-superforms';
	import { valibotClient } from 'sveltekit-superforms/adapters';
	import { Field } from 'formsnap';
	import { newsSchema } from '$lib/valibot';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibotClient(newsSchema)
	});

	const { form: input, enhance } = form;
</script>

<div class="min-w-5xl">
	<Heading title="Nueva Noticia" />
	<form class="flex flex-col gap-14" method="POST" use:enhance>
		<Field {form} name="title" let:constraints>
			<TextArea
				label="Titulo"
				placeholder="¿Cuál es el título de la noticia?"
				minlength={32}
				maxlength={512}
				{constraints}
				bind:value={$input.title}
			/>
		</Field>
		<Field {form} name="content" let:constraints>
			<TextArea
				label="Contenido"
				placeholder="¿Qué quieres contar en la noticia?"
				minlength={256}
				maxlength={4096}
				{constraints}
				bind:value={$input.content}
			/>
		</Field>
		<button type="submit" class="w-fit px-12 h-12 bg-black text-white font-medium rounded-md">
			Crear Noticia
		</button>
	</form>
</div>
