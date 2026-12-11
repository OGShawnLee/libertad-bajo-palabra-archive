<script>
	import Editor from '$lib/editor';
	import {
		Button,
		Category,
		Dialog,
		H1,
		H2,
		Icon,
		Input,
		Main,
		Social,
		Text,
		Time
	} from '@components';
	import { Avatar } from 'bits-ui';
	import { Control, Field, FieldErrors } from 'formsnap';
	import { valibotClient } from 'sveltekit-superforms/adapters';
	import { superForm as useSuperForm } from 'sveltekit-superforms';
	import { ColumnSchema } from '@schema/column';

	export let data;

	let open = false;

	const form = useSuperForm(data.form, {
		validators: valibotClient(ColumnSchema),
		onResult(event) {
			if (event.result.type === 'success') {
				open = false;
			}
		}
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>{data.column.title} - LBP Noticias</title>
</svelte:head>

<Main gap="gap-20">
	<div class="px-4 sm:px-0 flex flex-col place-items-start gap-10 lg:(grid grid-cols-12)">
		<div class="col-span-8 grid gap-4">
			<header>
				<Category.Column column="Columna" size="medium" />
				<H1 variant="content-page">{data.column.title}</H1>
			</header>
			<section class="grid gap-4">
				<H2 variant="hidden">Autor</H2>
				<div class="flex items-center gap-4">
					<Avatar.Root class="size-16 overflow-hidden">
						<Avatar.Image
							class="h-full w-full object-center object-cover"
							src="https://i.pinimg.com/564x/b5/24/d3/b524d348bd381ce3db9537c087034e4c.jpg"
						/>
					</Avatar.Root>
					<div class="grid">
						<span class="text-lg">
							<a
								href="/profile/{data.column.author.display_name}"
								class="link text-summit-light dark:text-summit font-medium"
							>
								{data.column.author.name}
							</a>
						</span>
						<Social.DisplayName display_name={data.column.author.display_name} />
					</div>
				</div>
				<Social.Group variant="row">
					<Social.Root variant="twitter" />
					<Social.Root variant="github" />
					<Social.Root variant="linkedin" />
				</Social.Group>
			</section>
			<div class="flex items-center justify-between">
				<Icon.Group>
					<Time variant="absolute" created_at={data.column.created_at} />
				</Icon.Group>
				<div class="ml-auto flex items-center gap-2">
					<Button.Square size="10" icon="bxs-bookmark">
						<Text.Paragraph>
							Añadir a <a href="/bookmarks" class="link font-medium">Marcadores</a>
						</Text.Paragraph>
					</Button.Square>
					{#if data.currentUser && data.currentUser.id === data.column.author.id}
						<Dialog.Root bind:open>
							<Dialog.Trigger asChild let:builder>
								<Button.Square
									size="10"
									icon="bxs-cog"
									label="Editar Columna"
									builders={[builder]}
								/>
							</Dialog.Trigger>
							<Dialog.Content title="Editar Columna">
								<form class="form-vertical" method="post" use:enhance>
									<Input.Group>
										<Input.Root>
											<Field {form} name="title">
												<Control let:attrs>
													<Input.Label for={attrs.name} label="Título" />
													<Input.Input
														id={attrs.name}
														placeholder={data.column.title}
														bind:value={$input.title}
													/>
												</Control>
												<FieldErrors class="text-xs text-middle" />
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
												<FieldErrors class="text-xs text-middle" />
											</Field>
										</Input.Root>
									</Input.Group>
									<Button.Rectangle height="h-12" main type="submit" text="Actualizar Columna" />
								</form>
							</Dialog.Content>
						</Dialog.Root>
					{/if}
					<Button.Square size="10" icon="bxs-share-alt" label="Compartir" />
				</div>
			</div>
			<Text.Group padding="px-0">
				{@html data.column.content}
			</Text.Group>
		</div>
	</div>
</Main>
