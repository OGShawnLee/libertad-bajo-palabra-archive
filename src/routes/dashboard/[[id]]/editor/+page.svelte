<script lang="ts">
	import Editor from '$lib/editor';
	import { GEOReachEnumeration, TopicEnumeration } from '$lib/schema/article';
	import { Select } from '$lib/components/Select';
	import { Button, H1, H2, Input, Main, Select as OGSelect } from '$lib/components';
	import { Control, Field, FieldErrors } from 'formsnap';
	import { DraftSchema } from '$lib/schema/article';
	import { valibotClient } from 'sveltekit-superforms/adapters';
	import { fileProxy, superForm as useSuperForm } from 'sveltekit-superforms';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibotClient(DraftSchema),
		dataType: 'json'
	});
	const { form: input, enhance } = form;

	const files = fileProxy(input, 'image');
</script>

<svelte:head>
	<title>Nuevo Artículo - LBP Noticias</title>
</svelte:head>

<Main gap="gap-10">
	<H1 variant="page">Nuevo Artículo</H1>
	<form
		class="grid items-start gap-10 lg:grid-cols-12"
		method="post"
		enctype="multipart/form-data"
		use:enhance
	>
		<div class="flex flex-col gap-8 lg:col-span-8">
			<section class="grid gap-10">
				<H2>Título y Contenido</H2>
				<Input.Group>
					<Input.Root>
						<Field {form} name="title">
							<Control let:attrs>
								<Input.Label for={attrs.name} label="Título" />
								<Input.TextArea
									id={attrs.name}
									placeholder="Introduzca el título de la noticia"
									bind:value={$input.title}
								/>
							</Control>
							<FieldErrors class="text-xs text-middle" />
						</Field>
					</Input.Root>
					<Input.Root>
						<Field {form} name="content">
							<Control let:attrs>
								<Input.Label for={attrs.name} label="Contenido" />
								<Editor name={attrs.name} bind:content={$input.content} />
							</Control>
							<FieldErrors class="text-xs text-middle" />
						</Field>
					</Input.Root>
				</Input.Group>
			</section>
			<div class="hidden lg:block">
				<Button.Rectangle height="h-12" main type="submit" text="Continuar" />
			</div>
		</div>
		<div class="grid gap-8 lg:col-span-4">
			<section class="grid gap-10">
				<H2>Imagen</H2>
				<Field {form} name="image">
					<Input.Root>
						<Input.Uploader
							bind:files={$files}
							imageURL={$input['image-url']}
							imageKey={$input['image-key']}
						/>
						<Input.Error />
					</Input.Root>
				</Field>
				<Input.Group>
					<Field {form} name="image-label">
						<Input.Root>
							<Control let:attrs>
								<Input.Label for={attrs.name} label="Descripción" />
								<Input.TextArea
									id={attrs.name}
									placeholder="Introduzca la descripción de la imagen"
									bind:value={$input['image-label']}
								/>
							</Control>
							<Input.Error />
						</Input.Root>
					</Field>
					<Field {form} name="image-src">
						<Input.Root>
							<Control let:attrs>
								<Input.Label for={attrs.name} label="Fuente" />
								<Input.TextArea
									id={attrs.name}
									placeholder="Introduzca la fuente de la imagen"
									bind:value={$input['image-src']}
								/>
							</Control>
							<Input.Error />
						</Input.Root>
					</Field>
				</Input.Group>
			</section>
			<section class="grid gap-10">
				<H2>Categorización</H2>
				<Input.Group>
					<Field {form} name="geographic-reach">
						<Control let:attrs>
							<Input.Label for={attrs.name} label="Alcance Geográfico" />
							<Select.Root.Single
								bind:value={$input['geographic-reach']}
								enumeration={GEOReachEnumeration}
								let:items
							>
								<Select.Trigger placeholder="Alcance Geografico" icon="bxs-map" {attrs} />
								<Select.Content {items} />
								<Select.Input name={attrs.name} />
							</Select.Root.Single>
						</Control>
						<Input.Error />
					</Field>
					<Input.Group>
						<Field {form} name="topics">
							<Control let:attrs>
								<Select.Root.Multiple
									bind:values={$input.topics}
									enumeration={TopicEnumeration}
									let:items
								>
									<Input.Label for={attrs.name} label="Categorías" />
									<Select.Trigger placeholder="Categorías" icon="bxs-category" {attrs} />
									<Select.Content {items} multiple />
									<Select.Input name={attrs.name} />
								</Select.Root.Multiple>
							</Control>
							<Input.Error />
						</Field>
					</Input.Group>
					<Input.Checkbox name="featured" label="Avenida Principal" />
				</Input.Group>
			</section>
		</div>
		<div class="w-full grid lg:hidden">
			<Button.Rectangle height="h-12" main type="submit" text="Continuar" />
		</div>
	</form>
</Main>

<style>
	:global(#content-preview > blockquote) {
		--uno: 'tip-tap-blockquote';
	}

	:global(#content-preview > h2) {
		--uno: 'tip-tap-heading';
	}

	:global(#content-preview > p) {
		--uno: 'tip-tap-paragraph';
	}

	:global(#content-preview > p > strong) {
		--uno: 'tip-tap-strong';
	}
</style>
