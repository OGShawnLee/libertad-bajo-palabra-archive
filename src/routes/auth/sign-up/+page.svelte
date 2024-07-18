<script>
	import { AuthLayout } from '$lib/layout';
	import { Button, Input } from '$lib/components';
</script>

<svelte:head>
	<title>Unase a LBP Noticias</title>
</svelte:head>

<AuthLayout variant="sign-up">
	<form class="form-vertical" method="post">
		<Input.Group>
			<Input.Root>
				<Input.Label for="email" icon="bx-envelope" label="Correo" />
				<Input.Input id="email" placeholder="Introduzca su correo electronico" type="email" />
			</Input.Root>
			<Input.Root>
				<Input.Label for="password" icon="bx-key" label="Contraseña" />
				<Input.Input id="password" placeholder="Introduzca su contraseña" type="password" />
			</Input.Root>
			<Input.Root>
				<Input.Label for="pin" icon="bx-key" label="Clave" />
				<Input.Pin name="pin" />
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
