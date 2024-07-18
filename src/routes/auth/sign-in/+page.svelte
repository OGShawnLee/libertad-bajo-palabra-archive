<script>
	import { AuthLayout } from '$lib/layout';
	import { Button, Input } from '$lib/components';
</script>

<svelte:head>
	<title>Acceda a LBP Noticias</title>
</svelte:head>

<AuthLayout variant="sign-in">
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
