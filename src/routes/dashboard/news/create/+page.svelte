<script>
	import { Heading, TextArea } from '$lib/components';
</script>

<div class="min-w-5xl">
	<Heading title="Nueva Noticia" />
	<form class="flex flex-col gap-14" method="POST">
		<div class="grid gap-12">
			<TextArea
				id="title"
				label="Titulo"
				minlength={40}
				maxlength={480}
				placeholder="¿Cuál es el titulo de la noticia?"
			/>
			<TextArea
				id="content"
				label="Contenido"
				minlength={10}
				maxlength={4098}
				placeholder="¿Cuál es el contenido de la noticia?"
			/>
		</div>
		<button type="submit" class="w-fit px-12 h-12 bg-black text-white font-medium rounded-md">
			Crear Noticia
		</button>
	</form>
</div>
