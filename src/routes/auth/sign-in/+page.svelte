<script>
	import { X } from 'lucide-svelte';
	import { Logo } from '$lib/layout';
	import { Input, Password } from '$lib/components';
	import { Field } from 'formsnap';
	import { superForm as useSuperForm } from 'sveltekit-superforms';
	import { valibotClient } from 'sveltekit-superforms/adapters';
	import { loginSchema } from '$lib/valibot';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibotClient(loginSchema)
	});

	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Libertad Bajo Palabra - Acceder</title>
</svelte:head>

<div class="col-span-4">
	<img
		src="https://images.freeimages.com/images/large-previews/37c/florianska-street-1421941.jpg"
		alt="Acceder"
		class="w-full h-full object-cover"
	/>
</div>
<div class="col-span-8">
	<header
		class="h-24 px-8 flex items-center justify-between border-b-3 border-orange-300 font-inter"
	>
		<h1 class="font-medium text-xl">
			Acceda a <Logo />
		</h1>
		<a class="button-square" href="/">
			<X class="text-black" />
		</a>
	</header>
	<form class="p-8 flex flex-col gap-9" method="POST" use:enhance>
		<Field {form} name="email" let:constraints>
			<Input
				label="Correo Electronico"
				placeholder="¿Cuál es su correo electronico?"
				minlength={3}
				maxlength={64}
				small
				{constraints}
				bind:value={$input.email}
			/>
		</Field>
		<Field {form} name="password" let:constraints>
			<Password
				label="Contraseña"
				placeholder="¿Cuál es su contraseña?"
				minlength={8}
				maxlength={64}
				small
				{constraints}
				bind:value={$input.password}
			/>
		</Field>
		<div class="flex flex-col items-center gap-3">
			<button type="submit" class="button-black">
				Iniciar Sesión
			</button>
			<a class="px-3 py-1.25 w-fit text-sm text-neutral-600 rounded-md" href="/auth/sign-up">
				¿No tiene una cuenta?
			</a>
		</div>
	</form>
</div>
