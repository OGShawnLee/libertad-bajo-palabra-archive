<script>
	import { Button, Input, Select } from "@components";
	import { GEOReachEnumeration, StepThreeSchema, TopicEnumeration } from "@schema/article";
	import { superForm } from "sveltekit-superforms";
	import { valibotClient } from "sveltekit-superforms/adapters";
	import { Field, Control } from "formsnap";
	import { Earth, Shapes } from "lucide-svelte";

	export let data;

	const form = superForm(data.form, {
		validators: valibotClient(StepThreeSchema),
    dataType: "json"
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
  <title>Editor (Categorrías) - LBP Noticias</title>
</svelte:head>

<h2 class="sr-only">Categorías</h2>
<form class="form-vertical" method="post" use:enhance>
	<Input.Root>
		<Input.Group>
			<Field {form} name="geographic-reach">
				<Control let:attrs>
					<Input.Label label="Alcance Geográfico" for={attrs.name} />
					<Select.Root.Single
						enumeration={GEOReachEnumeration}
						let:items
						bind:value={$input["geographic-reach"]}
					>
						<Select.Trigger placeholder="Seleccione un alcance geográfico" icon={Earth} {attrs} />
						<Select.Content {items} />
						<Select.Input name={attrs.name} />
					</Select.Root.Single>
				</Control>
				<Input.Error />
			</Field>
		</Input.Group>
		<Input.Group>
			<Field {form} name="topics">
				<Control let:attrs>
					<Input.Label label="Categorías" for={attrs.name} />
					<Select.Root.Multiple
						enumeration={TopicEnumeration}
						bind:values={$input.topics}
						let:items
					>
						<Select.Trigger placeholder="Seleccione una o más categorías" icon={Shapes} {attrs} />
						<Select.Content {items} multiple name={attrs.name} />
						<Select.Input name={attrs.name} />
					</Select.Root.Multiple>
				</Control>
				<Input.Error />
			</Field>
		</Input.Group>
	</Input.Root>
	<div class="button-collection">
		<Button.Rectangle height="h-12" main text="Guardar" type="submit" />
	</div>
</form>
