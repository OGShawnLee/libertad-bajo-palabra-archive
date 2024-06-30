<script lang="ts">
	import { Select, TextArea, Uploader } from '$lib/components';
	import { GEOReachPairings, TopicPairings, UploadArticleSchema, getGEOReachValue, getTopicValue } from '$lib/schema';
	import { Field } from 'formsnap';
	import { ArrowRight } from 'lucide-svelte';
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
	<title>Nuevo Articulo - LBP Noticias</title>
</svelte:head>

<div class="grid gap-12">
	<h1 class="uppercase font-roboto text-black text-xl tracking-tight">Nuevo Articulo</h1>
	<form
		class="grid items-start md:grid-cols-12 gap-12"
		method="post"
		enctype="multipart/form-data"
		use:enhance
	>
		<div class="md:col-span-7 lg:col-span-8 grid gap-9">
			<div class="grid gap-6">
				<Field {form} name="title" let:constraints>
					<TextArea
						name="title"
						title="Título"
						placeholder="Escribe el título del articulo"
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
						placeholder="Escribe el contenido del articulo"
						minlength={256}
						maxlength={4096}
						bind:value={$input.content}
						{constraints}
					/>
				</Field>
			</div>
			<footer class="hidden md:block">
				<button
					class="button-form button-form--submit w-full lg:w-1/2"
					type="submit"
					disabled={$submitting}
					aria-disabled={$submitting}
				>
					Continuar
					<ArrowRight class="button-form-icon" />
				</button>
			</footer>
		</div>
		<div class="md:col-span-5 lg:col-span-4 grid gap-9">
			<Field {form} name="image">
				<Uploader bind:files={$files} />
			</Field>
			<Field {form} name="image-description" let:constraints>
				<TextArea
					name="image-description"
					title="Descripción"
					placeholder="Describe la imagen"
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
					placeholder="Escribe de donde proviene"
					minlength={3}
					maxlength={64}
					smallText
					bind:value={$input['image-src']}
					{constraints}
				/>
			</Field>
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
					default={$input["topics"].map(getTopicValue)}
					pairings={TopicPairings}
					multiple
					on:change={(event) => {
						if (Array.isArray(event.detail)) {
							$input["topics"] = event.detail.map((topic) => topic.value);
						}
					}}
				/>
			</Field>
		</div>
		<footer class="md:hidden">
			<button
				class="w-full button-form button-form--submit"
				type="submit"
				disabled={$submitting}
				aria-disabled={$submitting}
			>
				Continuar
				<ArrowRight class="button-form-icon" />
			</button>
		</footer>
	</form>
</div>
