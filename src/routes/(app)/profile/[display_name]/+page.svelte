<script>
	import Editor from '$lib/editor';
	import {
		Button,
		CardCollection,
		ColumnCollection,
		Dialog,
		H1,
		Icon,
		Image,
		Input,
		Main,
		Social,
		Text,
		Time
	} from '$lib/components';
	import { Control, Field, FieldErrors } from 'formsnap';
	import { valibotClient } from 'sveltekit-superforms/adapters';
	import { superForm as useSuperForm } from 'sveltekit-superforms';
	import { UserSchema } from '$lib/schema';

	export let data;

	let open = false;

	$: form = useSuperForm(data.form, {
		validators: valibotClient(UserSchema),
		onResult(event) {
			if (event.result.type === 'success') {
				open = false;
			}
		}
	});
	$: ({ form: input, enhance } = form);
</script>

<svelte:head>
	<title>{data.profile.name} (@{data.profile.display_name}) - LBP Noticias</title>
</svelte:head>

<Main gap="gap-20">
	<div class="px-4 sm:px-0 flex flex-col place-items-start gap-10 md:(grid grid-cols-12)">
		<div class="hidden md:(grid gap-4 col-span-4) lg:col-span-3">
			<Image variant="profile" />
			<Social.Group>
				<Social.Root variant="twitter" />
				<Social.Root variant="github" />
				<Social.Root variant="linkedin" />
			</Social.Group>
		</div>
		<div class="w-full grid gap-6 md:col-span-8 lg:col-span-6">
			<header class="grid gap-3">
				<div class="flex flex-col justify-between gap-6">
					<Social.Avatar class="sm:hidden" size="size-24" />
					<div>
						<H1 variant="content-page">{data.profile.name}</H1>
						<Social.DisplayName large link={false} display_name={data.profile.display_name} />
					</div>
				</div>
				<Icon.Group>
					{#if data.profile.location}
						<Icon.Root>
							<Icon.Icon icon="bx-map" size="text-base" />
							<span class="text-as-lesser">{data.profile.location}</span>
						</Icon.Root>
					{/if}
					<Time joined_at={data.profile.created_at} />
				</Icon.Group>
				<div class="mr-auto flex gap-2">
					<Button.Rectangle height="h-10" main text="Seguir" />
					<Button.Square size="10" icon="bxs-message" label="Enviar Mensaje" />
					<Button.Square size="10" icon="bxs-radiation" label="Reportar" />
					{#if data.currentUser && data.currentUser.id === data.profile.id}
						<Dialog.Root bind:open>
							<Dialog.Trigger asChild let:builder>
								<Button.Square
									size="10"
									icon="bxs-cog"
									label="Editar Perfil"
									builders={[builder]}
								/>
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
														placeholder={data.profile.name}
														bind:value={$input.name}
													/>
												</Control>
												<FieldErrors class="text-xs text-middle" />
											</Field>
										</Input.Root>
										<Input.Root>
											<Field {form} name="location">
												<Control let:attrs>
													<Input.Label for={attrs.name} label="Ubicación" />
													<Input.Input
														id={attrs.name}
														placeholder={data.profile.location ?? 'Introduzca su ubicación'}
														bind:value={$input.location}
													/>
												</Control>
												<FieldErrors class="text-xs text-middle" />
											</Field>
										</Input.Root>
										<Input.Root>
											<Field {form} name="biography">
												<Control let:attrs>
													<Input.Label for={attrs.name} label="Contenido" />
													<Editor
														name={attrs.name}
														bind:content={$input.biography}
														variant="dialog-editor"
													/>
												</Control>
												<FieldErrors class="text-xs text-middle" />
											</Field>
										</Input.Root>
									</Input.Group>
									<Button.Rectangle height="h-12" main type="submit" text="Guardar Cambios" />
								</form>
							</Dialog.Content>
						</Dialog.Root>
					{/if}
				</div>
			</header>
			{#if data.profile.biography}
				<Text.Group padding="px-0">
					{@html data.profile.biography ?? '<p>Este usuario no ha escrito una biografía.</p>'}
				</Text.Group>
			{/if}
		</div>
	</div>
	<CardCollection variant="row-collection" title="Articulos" />
	<ColumnCollection variant="row-collection" title="Columnas" />
</Main>
