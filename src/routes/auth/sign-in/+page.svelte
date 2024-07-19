<script>
	import { AuthLayout } from '$lib/layout';
	import { Button, Input } from '$lib/components';
	import { Control, Field, FieldErrors } from 'formsnap';
	import { SignInSchema } from '$lib/schema';
	import { valibotClient } from 'sveltekit-superforms/adapters';
	import Debugger, { superForm as useSuperForm } from 'sveltekit-superforms';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibotClient(SignInSchema)
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Acceda a LBP Noticias</title>
</svelte:head>

<AuthLayout variant="sign-in">
	<form class="form-vertical" method="post" use:enhance>
		<Input.Group>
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
		</Input.Group>
		<div class="grid gap-3">
			<Button.Rectangle height="h-12" main text="Continuar" type="submit" />
			<a
				class="link h-10 w-fit mx-auto px-8 grid place-content-center outline-none border-2 border-transparent rounded-full focus:(border-summit-light dark:border-summit)"
				href="/auth/sign-up">¿No tiene una cuenta?</a
			>
			<div class="flex items-center justify-center gap-2">
				<Button.Square size="12" icon="bxl-apple" label="Iniciar Sesión con Apple" />
				<Button.Square size="12" icon="bxl-google" label="Iniciar Sesión con Google" />
				<Button.Square size="12" icon="bxl-microsoft" label="Iniciar Sesión con Microsoft" />
				<Button.Square size="12" icon="bxl-discord" label="Iniciar Sesión con Discord" />
				<Button.Square size="12" icon="bxl-slack" label="Iniciar Sesión con Slack" />
				<Button.Square size="12" icon="bxl-github" label="Iniciar Sesión con GitHub" />
			</div>
		</div>
	</form>
</AuthLayout>
