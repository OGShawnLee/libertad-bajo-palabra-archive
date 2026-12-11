<script>
	import { H1, H2, Select, TextArea, Uploader } from '$lib/components';
	import {
		GEOReachPairings,
		TopicPairings,
		UploadArticleSchema,
		getGEOReachValue,
		getTopicValue
	} from '$lib/schema';
	import { Field } from 'formsnap';
	import { fileProxy, superForm as useSuperForm } from 'sveltekit-superforms';
	import { valibot } from 'sveltekit-superforms/adapters';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibot(UploadArticleSchema)
	});
	const { form: input, enhance, submitting } = form;
	const files = fileProxy(form, 'image');
</script>

<svelte:head>
	<title>Nuevo Artículo - LBP Noticias</title>
</svelte:head>

<main class="grid gap-8">
	<H1>Nuevo Artículo</H1>
	<form
		class="grid items-start gap-12 lg:grid-cols-12"
		method="post"
		enctype="multipart/form-data"
		use:enhance
	>
		<div class="w-full grid gap-8 lg:col-span-7 xl:col-span-8">
			<section class="form-section">
				<H2 variant="form-section-header">Título y Contenido</H2>
				<div class="px-4 grid gap-4">
					<Field {form} name="title" let:constraints>
						<TextArea
							name="title"
							title="Título"
							placeholder="Escriba el título del artículo"
							minlength={16}
							maxlength={256}
							bind:value={$input.title}
							{constraints}
						/>
					</Field>
					<Field {form} name="content" let:constraints>
						<TextArea
							name="content"
							title="Contenido"
							placeholder="Escriba el contenido del artículo"
							minlength={256}
							maxlength={4096}
							bind:value={$input.content}
							{constraints}
						/>
					</Field>
				</div>
				<footer class="px-4 hidden lg:block">
					<button class="button-main" type="submit"> Publicar Artículo </button>
				</footer>
			</section>
		</div>
		<div class="w-full grid gap-8 lg:col-span-5 xl:col-span-4">
			<section class="form-section">
				<H2 variant="form-section-header">Imagen</H2>
				<div class="px-4 grid gap-4">
					<Field {form} name="image">
						<Uploader bind:files={$files} />
					</Field>
					<Field {form} name="image-description" let:constraints>
						<TextArea
							name="image-description"
							title="Descripción"
							placeholder="Escriba la descripción de la imagen"
							minlength={6}
							maxlength={256}
							smallText
							bind:value={$input['image-description']}
							{constraints}
						/>
					</Field>
					<Field {form} name="image-src" let:constraints>
						<TextArea
							name="image-src"
							title="Fuente"
							placeholder="Escriba de donde proviene la imagen"
							minlength={3}
							maxlength={64}
							smallText
							bind:value={$input['image-src']}
							{constraints}
						/>
					</Field>
				</div>
			</section>
			<section class="form-section">
				<H2 variant="form-section-header">Categorización</H2>
				<div class="px-4 grid gap-4">
					<Field {form} name="geographic-reach">
						<Select
							label="Alcance Geográfico"
							placeholder="Seleccione un alcance geográfico"
							default={getGEOReachValue('NATIONAL')}
							pairings={GEOReachPairings}
						/>
					</Field>
					<Field {form} name="topics">
						<Select
							label="Categorías"
							placeholder="Seleccione categorías"
							default={$input['topics'].map(getTopicValue)}
							pairings={TopicPairings}
							multiple
							on:change={(event) => {
								if (Array.isArray(event.detail)) {
									$input['topics'] = event.detail.map((topic) => topic.value);
								}
							}}
						/>
					</Field>
				</div>
			</section>
		</div>
		<footer class="lg:hidden">
			<button
				class="w-full button-main"
				type="submit"
				disabled={$submitting}
				aria-disabled={$submitting}
			>
				Publicar Artículo
			</button>
		</footer>
	</form>
</main>
