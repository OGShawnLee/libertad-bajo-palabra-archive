<script>
	import { Button, H1, H2, Input, Main, Select } from '$lib/components';
	import { Collapsible } from 'bits-ui';
	import { marked } from 'marked';

	let content = '';
	let preview = false;
</script>

<svelte:head>
	<title>Nuevo Artículo - LBP Noticias</title>
</svelte:head>

<Main gap="gap-10">
	<H1 variant="page">Nuevo Artículo</H1>
	<form action="" class="grid items-start gap-10 lg:grid-cols-12">
		<div class="flex flex-col gap-8 lg:col-span-8">
			<section class="grid gap-4">
				<H2>Título y Contenido</H2>
				<Input.Group>
					<Input.Root>
						<Input.Label for="title" label="Título" />
						<Input.TextArea id="title" placeholder="Introduzca el título de la noticia" />
					</Input.Root>
					<Collapsible.Root bind:open={preview}>
						<Input.Root>
							<div class="flex justify-between">
								<Input.Label for="content" label="Contenido" />
								{#if content}
									<Collapsible.Trigger
										class="h-10 px-4 flex items-center outline-none bg-transparent border border-button-light dark:border-button font-general focus:(border-summit-light dark:border-summit)"
									>
										{preview ? "Esconder" : "Mostrar"} Preview
									</Collapsible.Trigger>
								{/if}
							</div>
							{#if preview && content}
								<Collapsible.Content
									class="p-4 py-3 grid gap-8 border border-button-light dark:border-button"
									id="content-preview"
								>
									{@html marked.parse(content)}
								</Collapsible.Content>
							{:else}
								<Input.TextArea
									id="content"
									placeholder="Introduzca el contenido de la noticia"
									bind:value={content}
								/>
							{/if}
						</Input.Root>
					</Collapsible.Root>
				</Input.Group>
			</section>
			<div class="hidden lg:block">
				<Button variant="main" type="submit" size="h-12">Continuar</Button>
			</div>
		</div>
		<div class="grid gap-8 lg:col-span-4">
			<section class="grid gap-4">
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
			<section class="grid gap-4">
				<H2>Categorización</H2>
				<Select variant="geographic-reach" />
				<Select variant="categories" />
			</section>
		</div>
		<div class="w-full grid lg:hidden">
			<Button variant="main" type="submit" size="h-12">Continuar</Button>
		</div>
	</form>
</Main>

<style>
	:global(#content-preview > p) {
		--uno: 'font-general leading-8';
	}

	:global(#content-preview > p > strong) {
		--uno: 'font-semibold text-summit-light dark:text-summit';
	}

	:global(#content-preview > blockquote) {
		--uno: 'pl-4 border-l-4 border-accent-light dark:border-accent font-general leading-8';
	}

	:global(#content-preview > h2) {
		--uno: 'text-2xl text-summit-light dark:text-summit font-semibold';
	}
</style>
