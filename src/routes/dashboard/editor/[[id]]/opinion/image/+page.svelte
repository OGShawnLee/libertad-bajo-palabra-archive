<script>
	import { Button, createToast, Input, Uploader } from "@components";
	import { StepTwoSchema } from "@schema/article";
	import { fileProxy, superForm } from "sveltekit-superforms";
	import { valibotClient } from "sveltekit-superforms/adapters";
	import { Field, Control } from "formsnap";

	export let data;

	const form = superForm(data.form, {
		validators: valibotClient(StepTwoSchema),
		onResult({ result }) {
			if (result.type === "success" || result.type === "redirect") {
				createToast({
					data: {
						title: "Imagen guardada",
						description: "Imagen ha sido guardada satisfactoriamente.",
						type: "SUCCESS"
					}
				});
			} else {
				createToast({
					data: {
						title: "Imagen no guardada",
						description: "Imagen no ha sido guardada, intente de nuevo más tarde.",
						type: "ERROR"
					}
				});
			}
		}
	});
	const { form: input, enhance } = form;
	const files = fileProxy(input, "image");

	let is_same_picture = false;
	$: {
		if (data.draft?.picture) {
			if ($input.image) {
				is_same_picture = false;
			} else if (data.draft.picture.image_label != $input["image-label"]) {
				is_same_picture = false;
			} else if (data.draft.picture.image_src != $input["image-src"]) {
				is_same_picture = false;
			} else { 
				is_same_picture = true;
			}
		}
	}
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
		<Button.Rectangle height="h-12" main text="Guardar" type="submit" disabled={is_same_picture} />
	</div>
</form>
