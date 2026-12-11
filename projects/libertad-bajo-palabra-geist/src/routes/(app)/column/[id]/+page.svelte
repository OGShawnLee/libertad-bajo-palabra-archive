<script>
	import Editor from "$lib/editor";
	import { Avatar } from "bits-ui";
	import { Button, Collection, Dialog, Input, Separator, Social, Text, createToast } from "@components";
	import { Bookmark, Share } from "lucide-svelte";
	import { ColumnSchema } from "@schema/column";
	import { superForm } from "sveltekit-superforms";
	import { valibotClient } from "sveltekit-superforms/adapters";
	import { Field, Control } from "formsnap";

	export let data;

	let open = false;

	const form = superForm(data.form, {
		validators: valibotClient(ColumnSchema),
		onError({ result: { error } }) {
			createToast({
				data: {
					title: "Cambios no guardados",
					description: error.message,
					type: "ERROR"
				}
			});
		},
		onResult(event) {
			if (event.result.type === "success") {
				open = false;
				createToast({
					data: {
						title: "Cambios guardados",
						description: "Columna actualizada exitosamente.",
						type: "SUCCESS"
					}
				});
			}
		}
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>
		{data.column.title} - LBP Noticias
	</title>
</svelte:head>

<div class="grid gap-12">
	<div class="grid gap-12 lg:grid-cols-12">
		<main class="lg:col-span-8">
			<div class="grid gap-16">
				<div class="px-4 sm:px-16 grid gap-4">
					<header>
						<h1 class="heading heading--1">
							{data.column.title}
						</h1>
					</header>
					<section class="grid gap-4">
						<h2 class="sr-only">Autor</h2>
						<div class="flex items-center gap-4">
							<Avatar.Root class="size-16">
								<Avatar.Image
									class="h-full w-full object-center object-cover"
									src="https://i.pinimg.com/564x/b5/24/d3/b524d348bd381ce3db9537c087034e4c.jpg"
								/>
							</Avatar.Root>
							<div class="grid">
								<span class="text-lg">
									<a
										href="/profile/{data.column.author.display_name}"
										class="heading heading--4 link"
									>
										{data.column.author.name}
									</a>
								</span>
								<Social.DisplayName display_name={data.column.author.display_name} />
							</div>
						</div>
						<div class="flex items-center flex-wrap gap-y-0 gap-x-2">
							<Social.Link variant="twitter" />
							<Social.Link variant="github" />
							<Social.Link variant="linkedin" />
						</div>
					</section>
					<div class="button-collection">
						<Button.Square size="size-10" icon={Bookmark} label="Añadir a Marcadores" />
						<Button.Square size="size-10" icon={Share} label="Compartir" />
						{#if data.currentUser && data.currentUser.id === data.column.author.id}
							<div class="button-collection mt-2">
								<Dialog.Root bind:open>
									<Dialog.Trigger asChild let:builder>
										<Button.Rectangle height="h-10" text="Editar Columna" builders={[builder]} />
									</Dialog.Trigger>
									<Dialog.Content title="Editar Columna">
										<form class="form-vertical" method="post" use:enhance>
											<Input.Group>
												<Input.Root>
													<Field {form} name="title">
														<Control let:attrs>
															<Input.Label for={attrs.name} label="Nombre" />
															<Input.Input
																id={attrs.name}
																placeholder={data.column.title}
																bind:value={$input.title}
															/>
														</Control>
														<Input.Error />
													</Field>
												</Input.Root>
												<Input.Root>
													<Field {form} name="content">
														<Control let:attrs>
															<Input.Label for={attrs.name} label="Descripción" />
															<Editor
																name={attrs.name}
																bind:content={$input.content}
																text={null}
																variant="dialog-editor"
															/>
														</Control>
														<Input.Error />
													</Field>
												</Input.Root>
											</Input.Group>
											<Button.Rectangle height="h-12" main type="submit" text="Guardar Cambios" />
										</form>
									</Dialog.Content>
								</Dialog.Root>
							</div>
						{/if}
					</div>
				</div>
				<div class="px-4 sm:px-16">
					<Text.Group>
						{@html data.column.content}
					</Text.Group>
				</div>
			</div>
		</main>
		<aside class="sm:px-16 lg:(px-0 col-span-4)"></aside>
	</div>
	<Separator />
	<Collection.Opinion variant="row-collection" title="Entregas" opinions={data.column.opinions} />
</div>
