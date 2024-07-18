<script>
	import { AuthLayout } from '$lib/layout';
	import { Button, Input } from '$lib/components';
	import { Control, Field, FieldErrors } from 'formsnap';
	import { SignUpSchema } from '$lib/schema';
	import { valibotClient } from 'sveltekit-superforms/adapters';
	import { superForm as useSuperForm } from 'sveltekit-superforms';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibotClient(SignUpSchema)
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Unase a LBP Noticias</title>
</svelte:head>

<AuthLayout variant="sign-up">
	<form class="form-vertical" method="post" use:enhance>
		<Input.Group>
			<Input.Root>
				<Field {form} name="name">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon="bx-user-circle" label="Nombre" />
						<Input.Input
							id={attrs.name}
							placeholder="Introduzca su nombre completo"
							bind:value={$input.name}
						/>
					</Control>
					<FieldErrors class="text-xs text-middle" />
				</Field>
			</Input.Root>
			<Input.Root>
				<Field {form} name="display-name">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon="bx-at" label="Usuario" />
						<Input.Input
							id={attrs.name}
							placeholder="Introduzca su nombre de usuario"
							bind:value={$input["display-name"]}
						/>
					</Control>
					<FieldErrors class="text-xs text-middle" />
				</Field>
			</Input.Root>
			<Input.Root>
				<Field {form} name="email">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon="bx-envelope" label="Correo" />
						<Input.Input
							id={attrs.name}
							placeholder="Introduzca su correo electronico"
							type="email"
							bind:value={$input.email}
						/>
					</Control>
					<FieldErrors class="text-xs text-middle" />
				</Field>
			</Input.Root>
			<Input.Root>
				<Field {form} name="password">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon="bx-key" label="Contraseña" />
						<Input.Input
							id={attrs.name}
							placeholder="Introduzca su contraseña"
							type="password"
							bind:value={$input.password}
						/>
					</Control>
					<FieldErrors class="text-xs text-middle" />
				</Field>
			</Input.Root>
			<Input.Root>
				<Field {form} name="pin">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon="bx-lock" label="Clave" />
						<Input.Pin id={attrs.name} bind:value={$input.pin} />
					</Control>
					<FieldErrors class="text-xs text-middle" />
				</Field>
			</Input.Root>
		</Input.Group>
		<div class="grid gap-3">
			<Button.Rectangle height="h-12" main text="Continuar" type="submit" />
			<a
				class="link h-10 w-fit mx-auto px-8 grid place-content-center outline-none border-2 border-transparent rounded-full focus:(border-summit-light dark:border-summit)"
				href="/auth/sign-in">¿Ya tiene una cuenta?</a
			>
			<div class="flex items-center justify-center gap-2">
				<Button.Square size="12" icon="bxl-apple" label="Registrarse con Apple" />
				<Button.Square size="12" icon="bxl-google" label="Registrarse con Google" />
				<Button.Square size="12" icon="bxl-microsoft" label="Registrarse con Microsoft" />
				<Button.Square size="12" icon="bxl-discord" label="Registrarse con Discord" />
				<Button.Square size="12" icon="bxl-slack" label="Registrarse con Slack" />
				<Button.Square size="12" icon="bxl-github" label="Registrarse con GitHub" />
			</div>
		</div>
	</form>
</AuthLayout>
