<script lang="ts">
  import Editor from "$lib/editor";
  import { Button, Input, Select } from "@components";
	import { StepOneSchema } from "@schema/opinion";
	import { superForm } from "sveltekit-superforms";
  import { valibotClient } from "sveltekit-superforms/adapters";
  import { Field, Control } from "formsnap";
  import { Folder } from "lucide-svelte";

  export let data;

  const ColumnEnumeration = data.columns.reduce((enumeration, { id, title }) => {
    enumeration[id] = title;
    return enumeration;
  }, {} as Record<string, string>)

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
            placeholder="Introduzca el título de su artículo de opinión"
            bind:value={$input.title} 
          />
        </Control>
        <Input.Error />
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
        <Input.Error />
      </Field>
    </Input.Group>
  </Input.Root>
  <Input.Group>
    <Field {form} name="column-id">
      <Control let:attrs>
        <Input.Label label="Columna" for={attrs.name} />
        <Select.Root.Single
          enumeration={ColumnEnumeration}
          let:items
          bind:value={$input["column-id"]}
        >
          <Select.Trigger placeholder="Seleccione una columna" icon={Folder} {attrs} />
          <Select.Content {items} />
          <Select.Input name={attrs.name} />
        </Select.Root.Single>
      </Control>
      <Input.Error />
    </Field>
  </Input.Group>
  <div class="button-collection">
    <Button.Rectangle height="h-12" main text="Guardar" type="submit" />
  </div>
</form>