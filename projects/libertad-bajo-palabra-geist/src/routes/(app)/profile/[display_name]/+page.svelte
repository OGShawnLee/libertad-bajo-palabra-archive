<script>
	import Editor from "$lib/editor";
	import {
		Button,
		Collection,
		Dialog,
		Image,
		Input,
		Separator,
		Social,
		Text,
		Time,
		createToast
	} from "@components";
	import { UserSchema } from "@schema/user";
	import { MapPin } from "lucide-svelte";
	import { superForm } from "sveltekit-superforms";
	import { valibotClient } from "sveltekit-superforms/adapters";
	import { Field, Control } from "formsnap";

	export let data;

	let open = false;

	const form = superForm(data.form, {
		validators: valibotClient(UserSchema),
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
						description: "Perfil actualizado exitosamente.",
						type: "SUCCESS"
					}
				});
			}
		}
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>{data.author.name} (@{data.author.display_name}) - LBP Noticias</title>
</svelte:head>

<div class="grid gap-12">
	<main class="px-4 sm:px-0 grid items-start gap-12 md:grid-cols-12">
		<div class="hidden md:(grid gap-4 col-span-4) lg:col-span-3">
			<Image.Profile />
			<div class="px-4 grid gap-2">
				<Social.Link variant="twitter" />
				<Social.Link variant="github" />
				<Social.Link variant="linkedin" />
			</div>
		</div>
		<div class="grid gap-8 md:col-span-8 lg:col-span-6">
			<div class="grid gap-4">
				<div class="md:hidden">
					<Social.Avatar size="size-24" />
				</div>
				<header>
					<h1 class="heading heading--1-profile">{data.author.name}</h1>
					<Social.DisplayName display_name={data.author.display_name} link={false} />
				</header>
				<div class="grid gap-2">
					<div class="icon-collection flex-wrap gap-y-1">
						<Time joined_at={data.author.created_at} variant="absolute" />
						{#if data.author.location}
							<div class="icon-group text-lesser">
								<MapPin size={16} />
								<p class="text-xs">{data.author.location}</p>
							</div>
						{/if}
					</div>
					<div class="flex items-center flex-wrap gap-y-0 gap-x-2 md:hidden">
						<Social.Link variant="twitter" smaller />
						<Social.Link variant="github" smaller />
						<Social.Link variant="linkedin" smaller />
					</div>
				</div>
				{#if data.currentUser && data.currentUser.id === data.author.id}
					<div class="button-collection mt-2">
						<Dialog.Root bind:open>
							<Dialog.Trigger asChild let:builder>
								<Button.Rectangle height="h-10" text="Editar Perfil" builders={[builder]} />
							</Dialog.Trigger>
							<Dialog.Content title="Editar Perfil">
								<form class="form-vertical" method="post" use:enhance>
									<Input.Group>
										<Input.Root>
											<Field {form} name="name">
												<Control let:attrs>
													<Input.Label for={attrs.name} label="Nombre" />
													<Input.Input
														id={attrs.name}
														placeholder={data.author.name}
														bind:value={$input.name}
													/>
												</Control>
												<Input.Error />
											</Field>
										</Input.Root>
										<Input.Root>
											<Field {form} name="location">
												<Control let:attrs>
													<Input.Label for={attrs.name} label="Ubicación" />
													<Input.Input
														id={attrs.name}
														placeholder={data.author.location ?? "Introduzca su ubicación"}
														bind:value={$input.location}
													/>
												</Control>
												<Input.Error />
											</Field>
										</Input.Root>
										<Input.Root>
											<Field {form} name="biography">
												<Control let:attrs>
													<Input.Label for={attrs.name} label="Contenido" />
													<Editor
														name={attrs.name}
														bind:content={$input.biography}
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
			{#if data.author.biography}
				<Text.Group>
					{@html data.author.biography}
				</Text.Group>
			{/if}
		</div>
	</main>
	<Separator />
	<Collection.Article title="Artículos" variant="row-collection" articles={data.author.articles} />
	<Separator />
	<Collection.Opinion title="Opiniones" variant="row-collection" opinions={data.author.opinions} />
</div>
