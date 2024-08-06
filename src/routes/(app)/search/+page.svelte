<script>
	import { GEOReachSearchEnumeration, TopicSearchEnumeration } from "@schema/search";
	import { Button, Collection, Input, Select, Text } from "@components";
	import { Control, Field } from "formsnap";
	import { SearchSchema } from "@schema/search";
	import { valibotClient } from "sveltekit-superforms/adapters";
	import { superForm } from "sveltekit-superforms";
	import { Earth, Search, Shapes } from "lucide-svelte";

	export let data;

	const form = superForm(data.form, {
		validators: valibotClient(SearchSchema),
		dataType: "json"
	});
	const { form: input } = form;
</script>

<svelte:head>
	<title>Busqueda - LBP Noticias</title>
</svelte:head>

<main class="grid gap-10">
	<div class="px-4 sm:px-0 grid gap-4">
		<h1 class="heading heading--1">Busqueda</h1>
		<Text.Paragraph>
			Encuentre las noticias que necesite de entre los miles de artículos que tenemos en nuestra
			base de datos.
		</Text.Paragraph>
		<form class="form-vertical" method="get">
			<div class="flex items-center gap-2">
				<Input.Label for="term" label="Termino de busqueda" hidden />
				<Input.Input
					id="term"
					variant="search-input"
					placeholder="Busque por título o contenido"
					bind:value={$input.term}
				/>
				<div class="hidden sm:block">
					<Button.Rectangle height="h-12" main text="Buscar" type="submit" />
				</div>
				<div class="sm:hidden">
					<Button.Square size="size-12" main icon={Search} label="Busquar" type="submit" />
				</div>
			</div>
			<div class="grid gap-2 md:grid-cols-2">
				<Input.Group>
					<Field {form} name="geographic-reach">
						<Control let:attrs>
							<Input.Label label="Alcance Geográfico" for={attrs.name} />
							<Select.Root.Single
								enumeration={GEOReachSearchEnumeration}
								let:items
								bind:value={$input["geographic-reach"]}
							>
								<Select.Trigger
									placeholder="Seleccione un alcance geográfico"
									icon={Earth}
									{attrs}
								/>
								<Select.Content {items} />
								<Select.Input name="geographic-reach" />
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
								enumeration={TopicSearchEnumeration}
								bind:values={$input.topics}
								let:items
							>
								<Select.Trigger
									placeholder="Seleccione una o más categorías"
									icon={Shapes}
									{attrs}
								/>
								<Select.Content {items} multiple name="topics" />
								<Select.Input name={attrs.name} />
							</Select.Root.Multiple>
						</Control>
						<Input.Error />
					</Field>
				</Input.Group>
			</div>
		</form>
	</div>
	<Collection.Article title="Resultados" variant="row-collection" articles={data.articles} />
</main>
