<script>
	import Editor from "$lib/editor";
	import { Button, Input, Separator, Text } from "@components";
	import { ColumnSchema } from "@schema/column";
	import { superForm } from "sveltekit-superforms";
  import { valibotClient } from "sveltekit-superforms/adapters";
  import { Field, Control } from "formsnap";

	export let data;

	const form = superForm(data.form, {
    validators: valibotClient(ColumnSchema),
  });
  const { form: input, enhance } = form;
</script>

<svelte:head>
  <title>Editor (Columna) - LBP Noticias</title>
</svelte:head>

<main class="grid gap-10">
	<header>
		<h1 class="heading heading--1">Creando una nueva columna</h1>
		<Text.Paragraph>
      Cree la columna que desee, y añada articulos de opinión bajo el nombre de esta columna.
		</Text.Paragraph>
	</header>
	<Separator />
<form class="form-vertical" method="post" use:enhance>
  <Input.Root>
    <Input.Group>
      <Field {form} name="title">
        <Control let:attrs>
          <Input.Label for={attrs.name} label="Título" />
          <Input.TextArea 
            id={attrs.name}
            placeholder="Introduzca el título de su columna"
            bind:value={$input.title} 
          />
        </Control>
        <Input.Error/>
      </Field>
    </Input.Group>
    <Input.Group>
      <Field {form} name="content">
        <Control let:attrs>
          <Input.Label for={attrs.name} label="Descripción" />
          <Editor 
            name={attrs.name}
            bind:content={$input.content}
            variant="editor"
          />
        </Control>
        <Input.Error/>
      </Field>
    </Input.Group>
  </Input.Root>
  <div class="button-collection">
    <Button.Rectangle height="h-12" main text="Publicar Columna" type="submit" />
  </div>
</form>
</main>