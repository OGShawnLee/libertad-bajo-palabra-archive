<script>
	import { Button, Input, Uploader } from "@components";
	import { StepTwoSchema } from "@schema/article";
	import { fileProxy, superForm } from "sveltekit-superforms";
	import { valibotClient } from "sveltekit-superforms/adapters";
	import { Field, Control } from "formsnap";

	export let data;

	const form = superForm(data.form, {
		validators: valibotClient(StepTwoSchema)
	});
	const { form: input, enhance } = form;
	const files = fileProxy(input, "image");
</script>

<svelte:head>
  <title>Editor (Imagen) - LBP Noticias</title>
</svelte:head>

<h2 class="sr-only">Imagen</h2>
<form class="form-vertical" method="post" use:enhance enctype="multipart/form-data">
	<Input.Root>
		<Field {form} name="image">
			<Input.Root>
				<Uploader
					bind:files={$files}
					imageSRC={$input["image-src"]}
					imageLabel={$input["image-label"]}
					imageURL={$input["image-url"]}
					imageKey={$input["image-key"]}
				/>
				<Input.Error />
			</Input.Root>
		</Field>
		<Input.Group>
			<Field {form} name="image-label">
				<Control let:attrs>
					<Input.Label for={attrs.name} label="Descripción" />
					<Input.TextArea
						id={attrs.name}
						placeholder="Introduzca la descripción de la imagen"
						bind:value={$input["image-label"]}
					/>
				</Control>
				<Input.Error />
			</Field>
		</Input.Group>
		<Input.Group>
			<Field {form} name="image-src">
				<Control let:attrs>
					<Input.Label for={attrs.name} label="Fuente" />
					<Input.Input
						id={attrs.name}
						placeholder="Introduzca de donde proviene la imagen"
						type="text"
						bind:value={$input["image-src"]}
					/>
				</Control>
				<Input.Error />
			</Field>
		</Input.Group>
	</Input.Root>
	<div class="button-collection">
		<Button.Rectangle height="h-12" main text="Guardar" type="submit" />
	</div>
</form>
