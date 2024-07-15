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
	import { Avatar } from 'bits-ui';

	export let data;
</script>

<svelte:head>
	<title>{data.name} (@{data.display_name}) - LBP Noticias</title>
</svelte:head>

<Main gap="gap-20">
	<div class="flex flex-col place-items-start gap-10 md:(grid grid-cols-12)">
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
					<Avatar.Root class="size-24 rounded-xl overflow-hidden md:hidden">
						<Avatar.Image
							class="h-full w-full object-center object-cover"
							src="https://i.pinimg.com/564x/b5/24/d3/b524d348bd381ce3db9537c087034e4c.jpg"
						/>
					</Avatar.Root>
					<div>
						<H1 variant="profile">{data.name}</H1>
						<Social.DisplayName large />
					</div>
				</div>
				<Icon.Group>
					<Icon.Root>
						<Icon.Icon icon="bxs-map" size="text-base" />
						<p>México, Veracruz, Xalapa</p>
					</Icon.Root>
					<Time variant="join-time" />
				</Icon.Group>
				<div class="mr-auto flex gap-2">
					<Button.Rectangle height="h-10" main text="Seguir" />
					<Button.Square size="10" icon="bxs-message" label="Enviar Mensaje" />
					<Button.Square size="10" icon="bxs-radiation" label="Reportar" />
					<Dialog.Root>
						<Dialog.Trigger asChild let:builder>
							<Button.Square size="10" icon="bxs-cog" label="Editar Perfil" builders={[builder]} />
						</Dialog.Trigger>
						<Dialog.Content title="Editar Perfil">
							<form class="grid gap-8">
								<Input.Group>
									<Input.Root>
										<Input.Label for="name" label="Nombre" />
										<Input.Input id="name" placeholder="Luis Donaldo Ortiz García" bind:value={data.name} />
									</Input.Root>
									<Input.Root>
										<Input.Label for="content" label="Contenido" />
										<Editor name="content" content={data.biography} variant="dialog-editor" />
									</Input.Root>
								</Input.Group>
								<Button.Rectangle height="h-12" main type="submit" text="Guardar Cambios" />
							</form>
						</Dialog.Content>
					</Dialog.Root>
				</div>
			</header>
			<Text.Group padding="px-0">
				{@html data.biography}
			</Text.Group>
		</div>
	</div>
	<CardCollection variant="row-collection" title="Articulos" />
	<ColumnCollection variant="row-collection" title="Columnas" />
</Main>
