<script>
	import { Button, H1, H2, Input, Select } from '$lib/components';
</script>

<svelte:head>
	<title>Nuevo Artículo - LBP Noticias</title>
</svelte:head>

<main class="grid gap-10">
	<H1 variant="page">Nuevo Artículo</H1>
	<form action="" class="grid items-start gap-10 md:grid-cols-12">
		<div class="flex flex-col gap-8 md:col-span-8">
			<section class="grid gap-4">
				<H2>Título y Contenido</H2>
				<Input.Group>
					<Input.Root>
						<Input.Label for="title" label="Título" />
						<Input.TextArea id="title" placeholder="Introduzca el título de la noticia" />
					</Input.Root>
					<Input.Root>
						<Input.Label for="content" label="Contenido" />
						<Input.TextArea id="content" placeholder="Introduzca el contenido de la noticia" />
					</Input.Root>
				</Input.Group>
			</section>
      <div class="hidden md:block">
        <Button variant="main" type="submit" size="h-12">Continuar</Button>
      </div>
		</div>
		<div class="grid gap-8 md:col-span-4">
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
     <div class="w-full grid md:hidden">
        <Button variant="main" type="submit" size="h-12">Continuar</Button>
      </div>
	</form>
</main>
