<script>
	import { Button, Input } from '$lib/components';
	import { AuthLayout } from '$lib/layout';
</script>

<svelte:head>
	<title>Acceda a LBP Noticias</title>
</svelte:head>

<AuthLayout variant="sign-in">
	<form class="flex flex-col gap-8" action="">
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
			<Button variant="main" size="h-12">Continuar</Button>
			<a
				class="link h-10 w-fit mx-auto px-8 grid place-content-center outline-none border-2 border-transparent rounded-full focus:(border-summit-light dark:border-summit)"
				href="/auth/sign-up">¿No tiene una cuenta?</a
			>
			<div class="flex items-center justify-center gap-2">
				<Button variant="square" size="size-12" icon="bxl-apple" />
				<Button variant="square" size="size-12" icon="bxl-google" />
				<Button variant="square" size="size-12" icon="bxl-microsoft" />
				<Button variant="square" size="size-12" icon="bxl-discord" />
				<Button variant="square" size="size-12" icon="bxl-slack" />
				<Button variant="square" size="size-12" icon="bxl-github" />
			</div>
		</div>
	</form>
</AuthLayout>
