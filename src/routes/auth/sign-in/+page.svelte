<script lang="ts">
	import AuthPage from "../AuthPage.svelte";
	import { Input, Password } from "$lib/components";
	import { Field } from "formsnap";
	import { toast } from "$lib/layout";
	import { superForm as useSuperForm } from "sveltekit-superforms";
	import { valibotClient } from "sveltekit-superforms/adapters";
	import { loginSchema } from "$lib/valibot";

	export let data;

	const form = useSuperForm(data.form, {
		validators: valibotClient(loginSchema),
		onError(event) {
			let title: string;

			if (event.result.status == 400) {
				title = "Correo no Confirmado";
			} else if (event.result.status == 403) {
				title = "Credenciales Incorrectas";
			} else {
				title = "Error de Acceso";
			}

			toast.push({
				type: "error",
				title: title,
				message: event.result.error.message
			});
		}
	});

	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Libertad Bajo Palabra - Acceder</title>
</svelte:head>

<AuthPage variant="sign-in" let:className let:AuthFormFooter>
	<form class={className} method="POST" use:enhance>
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
		<AuthFormFooter variant="sign-in" />
	</form>
</AuthPage>
