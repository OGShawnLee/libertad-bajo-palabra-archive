<script>
	import Editor from '$lib/editor';
	import { Button, H1, H2, Input, Main, Select } from '$lib/components';
	import { Collapsible } from 'bits-ui';

	export let data;

	let content = data.content;
	let preview = false;
</script>

<svelte:head>
	<title>Nuevo Artículo - LBP Noticias</title>
</svelte:head>

<Main gap="gap-10">
	<H1 variant="page">Nuevo Artículo</H1>
	<form action="" class="grid items-start gap-10 lg:grid-cols-12">
		<div class="flex flex-col gap-8 lg:col-span-8">
			<section class="grid gap-10">
				<H2>Título y Contenido</H2>
				<Input.Group>
					<Input.Root>
						<Input.Label for="title" label="Título" />
						<Input.TextArea
							id="title"
							placeholder="Introduzca el título de la noticia"
							value={data.title}
						/>
					</Input.Root>
					<Collapsible.Root bind:open={preview}>
						<Input.Root>
							<Input.Label for="content" label="Contenido" />
							<Editor name="content" bind:content />
						</Input.Root>
					</Collapsible.Root>
				</Input.Group>
			</section>
			<div class="hidden lg:block">
				<Button.Rectangle height="h-12" main type="submit" text="Continuar" />
			</div>
		</div>
		<div class="grid gap-8 lg:col-span-4">
			<section class="grid gap-10">
				<H2>Imagen</H2>
				<Input.Uploader />
				<Input.Group>
					<Input.Root>
						<Input.Label for="image-description" label="Descripción" />
						<Input.TextArea
							id="image-description"
							placeholder="Escriba la descripción de la imagen"
						/>
					</Input.Root>
					<Input.Root>
						<Input.Label for="image-src" label="Fuente" />
						<Input.TextArea id="image-src" placeholder="Introduzca la fuente de la imagen" />
					</Input.Root>
				</Input.Group>
			</section>
			<section class="grid gap-10">
				<H2>Categorización</H2>
				<Input.Group>
					<Select variant="geographic-reach" />
					<Select variant="categories" />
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
