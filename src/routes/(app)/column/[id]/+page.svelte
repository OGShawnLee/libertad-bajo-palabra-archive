<script>
	import Editor from "$lib/editor";
	import { Button, Card, Dialog, Input, Text, Time, createToast } from "@components";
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

<div class="grid gap-24">
	<div class="grid gap-12 lg:grid-cols-12">
		<main class="lg:col-span-8">
			<div class="grid gap-16">
				<div class="px-4 sm:px-16 grid gap-4">
					<div>
						<header>
							<h1 class="heading heading--1">
								{data.column.title}
							</h1>
						</header>
					</div>
					<div class="flex items-center justify-between flex-wrap gap-y-4 gap-x-12">
						<div>
							<span class="text-sm">
								Por
								<a href="/profile/{data.column.author.display_name}" class="link font-medium">
									{data.column.author.name}
								</a>
							</span>
							<Time
								variant="absolute"
								created_at={data.column.created_at}
								updated_at={data.column.last_issued_at}
							/>
						</div>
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
	<Card.Article.Collection variant="row-collection" title="Entregas" rows={2} />
</div>
