<script>
  import Editor from "$lib/editor";
  import { Button, Input } from "@components";
	import { StepOneSchema } from "@schema/article";
	import { superForm } from "sveltekit-superforms";
  import { valibotClient } from "sveltekit-superforms/adapters";
  import { Field, Control } from "formsnap";

  export let data;

  const form = superForm(data.form, {
    validators: valibotClient(StepOneSchema),
  });
  const { form: input, enhance } = form;
</script>

<svelte:head>
  <title>Editor (Inicio) - LBP Noticias</title>
</svelte:head>

<h2 class="sr-only">Inicio</h2>
<form class="form-vertical" method="post" use:enhance>
  <Input.Root>
    <Input.Group>
      <Field {form} name="title">
        <Control let:attrs>
          <Input.Label for={attrs.name} label="Título" />
          <Input.TextArea 
            id={attrs.name}
            placeholder="Introduzca el título de su artículo"
            bind:value={$input.title} 
          />
        </Control>
        <Input.Error/>
      </Field>
    </Input.Group>
    <Input.Group>
      <Field {form} name="content">
        <Control let:attrs>
          <Input.Label for={attrs.name} label="Contenido" />
          <Editor 
            name={attrs.name}
            bind:content={$input.content}
            bind:text={$input.text}
            variant="editor"
          />
        </Control>
        <Input.Error/>
      </Field>
    </Input.Group>
  </Input.Root>
  <div class="button-collection">
    <Button.Rectangle height="h-12" main text="Guardar" type="submit" />
  </div>
</form>