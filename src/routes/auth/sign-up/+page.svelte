<script lang="ts">
	import AuthPage from '../AuthPage.svelte';
	import { Input, Password } from '$lib/components';
	import { Field } from 'formsnap';
	import { toast } from '$lib/layout';
	import { superForm as useSuperForm } from 'sveltekit-superforms';
	import { valibotClient } from 'sveltekit-superforms/adapters';
	import { userSchema } from '$lib/valibot';

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibotClient(userSchema),
		onResult(event) {
			if (event.result.type !== "success") return;
			toast.push({
				type: 'warning',
				title: "Cuenta Creada",
				message: "Verifique su correo electronico antes de iniciar sesión.",
			});
		},
		onError() {
			toast.push({
				type: 'error',
				title: "Cuenta no Creada",
				message: "No se ha podido crear su cuenta, intente más tarde."
			});			
		}
	});

	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Libertad Bajo Palabra - Registrarse</title>
</svelte:head>

<AuthPage variant="sign-up" let:className let:AuthFormFooter>
	<form class={className} method="POST" use:enhance>
		<Field {form} name="name" let:constraints>
			<Input
				label="Nombre"
				placeholder="¿Cómo se llama?"
				minlength={6}
				maxlength={32}
				small
				{constraints}
				bind:value={$input.name}
			/>
		</Field>
		<Field {form} name="email" let:constraints>
			<Input
				label="Correo Electronico"
				placeholder="¿Cuál será su correo electronico?"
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
				placeholder="¿Cuál será contraseña?"
				minlength={8}
				maxlength={64}
				small
				{constraints}
				bind:value={$input.password}
			/>
		</Field>
		<AuthFormFooter variant="sign-up" />
	</form>
</AuthPage>

