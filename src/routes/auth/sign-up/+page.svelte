<script>
	import { Button, H1, Input } from '$lib/components';
	import { AuthLayout, SiteLogo } from '$lib/layout';
</script>

<svelte:head>
	<title>Unase a LBP Noticias</title>
</svelte:head>

<AuthLayout variant="sign-up">
	<form class="flex flex-col gap-8" action="">
		<Input.Group>
			<Input.Root>
				<Input.Label for="name" icon="bx-user-pin" label="Nombre" />
				<Input.Input id="name" placeholder="Introduzca su nombre" type="text" />
			</Input.Root>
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
				href="/auth/sign-in">¿Ya tiene una cuenta?</a
			>
		</div>
	</form>
</AuthLayout>
