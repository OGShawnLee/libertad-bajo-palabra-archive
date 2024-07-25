<script lang="ts">
	import Editor from '$lib/editor';
	import { Button, H1, Input, Main } from '@components';
	import { Control, Field, FieldErrors } from 'formsnap';
	import { ColumnSchema } from '@schema/column';
	import { valibotClient } from 'sveltekit-superforms/adapters';
	import { superForm as useSuperForm } from 'sveltekit-superforms';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibotClient(ColumnSchema)
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Nueva Columna - LBP Noticias</title>
</svelte:head>

<Main gap="gap-10">
	<H1 variant="page">Nueva Columna</H1>
	<form class="grid items-start gap-10 lg:grid-cols-12" method="post" use:enhance>
		<div class="flex flex-col gap-8 lg:col-span-8">
			<section class="max-w-2xl grid gap-10">
				<Input.Group>
					<Input.Root>
						<Field {form} name="title">
							<Control let:attrs>
								<Input.Label for={attrs.name} label="Título" />
								<Input.TextArea
									id={attrs.name}
									placeholder="Introduzca el título de la columna"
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
								<Editor name={attrs.name} bind:content={$input.content} />
							</Control>
							<FieldErrors class="text-xs text-middle" />
						</Field>
					</Input.Root>
				</Input.Group>
				<div class="block">
					<Button.Rectangle height="h-12" main type="submit" text="Continuar" />
				</div>
			</section>
		</div>
	</form>
</Main>
