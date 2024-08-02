<script>
	import { AuthLayout } from "@layout";
	import { Icon, Button, Input, createToast } from "@components";
	import { Control, Field } from "formsnap";
	import { SignUpSchema } from "@schema/user";
	import { valibotClient } from "sveltekit-superforms/adapters";
	import { superForm } from "sveltekit-superforms";
	import { AtSign, Key, Lock, Mail, User } from "lucide-svelte";

	export let data;

	const form = superForm(data.form, {
		validators: valibotClient(SignUpSchema),
		onError({ result: { error } }) {
			createToast({
				closeDelay: 5000,
				data: { title: "Sin Cuenta", description: error.message, type: "ERROR" },
			});
		}
	});
	const { form: input, enhance } = form;
</script>

<svelte:head>
	<title>Unase a LBP Noticias</title>
</svelte:head>


<AuthLayout variant="sign-up">
	<form class="form-vertical" method="post" use:enhance>
		<Input.Root>
			<Input.Group>
				<Field {form} name="name">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon={User} label="Nombre" />
						<Input.Input
							id={attrs.name}
							placeholder="Introduzca su nombre completo"
							bind:value={$input.name}
						/>
					</Control>
					<Input.Error />
				</Field>
			</Input.Group>
			<Input.Group>
				<Field {form} name="display-name">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon={AtSign} label="Usuario" />
						<Input.Input
							id={attrs.name}
							placeholder="Introduzca su nombre de usuario"
							bind:value={$input["display-name"]}
						/>
					</Control>
					<Input.Error />
				</Field>
			</Input.Group>
			<Input.Group>
				<Field {form} name="email">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon={Mail} label="Correo" />
						<Input.Input
							id={attrs.name}
							placeholder="Introduzca su correo electronico"
							type="email"
							bind:value={$input.email}
						/>
					</Control>
					<Input.Error />
				</Field>
			</Input.Group>
			<Input.Group>
				<Field {form} name="password">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon={Key} label="Contraseña" />
						<Input.Input
							id={attrs.name}
							placeholder="Introduzca su contraseña"
							type="password"
							bind:value={$input.password}
						/>
					</Control>
					<Input.Error />
				</Field>
			</Input.Group>
			<Input.Group>
				<Field {form} name="pin">
					<Control let:attrs>
						<Input.Label for={attrs.name} icon={Lock} label="Clave" />
						<Input.Pin id={attrs.name} bind:value={$input.pin} />
					</Control>
					<Input.Error />
				</Field>
			</Input.Group>
		</Input.Root>
		<div class="grid gap-4">
			<Button.Rectangle height="h-12" main text="Continuar" type="submit" />
			<a
				class="link h-10 w-fit mx-auto px-8 grid place-content-center outline-none border-2 border-transparent rounded-full focus:(border-summit-light dark:border-summit)"
				href="/auth/sign-in">¿Ya tiene una cuenta?</a
			>
			<div class="button-collection justify-center">
				<Button.Square size="size-12" label="Acceda con Apple">
					<Icon.Boxicon icon="bxl-apple" />
				</Button.Square>
				<Button.Square size="size-12" label="Acceda con Google">
					<Icon.Boxicon icon="bxl-google" />
				</Button.Square>
				<Button.Square size="size-12" label="Acceda con Microsoft">
					<Icon.Boxicon icon="bxl-microsoft" />
				</Button.Square>
				<Button.Square size="size-12" label="Acceda con Discord">
					<Icon.Boxicon icon="bxl-discord" />
				</Button.Square>
				<Button.Square size="size-12" label="Acceda con Slack">
					<Icon.Boxicon icon="bxl-slack" />
				</Button.Square>
				<Button.Square size="size-12" label="Acceda con GitHub">
					<Icon.Boxicon icon="bxl-github" />
				</Button.Square>
			</div>
		</div>
	</form>
</AuthLayout>
