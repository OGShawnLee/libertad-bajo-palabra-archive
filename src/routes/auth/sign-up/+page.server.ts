import auth from "@auth";
import e, { getClient } from "@db";
import { ACCESS_PIN } from "$env/static/private";
import { ConstraintViolationError } from "edgedb";
import { SignUpSchema } from "@schema/user";
import { error, fail, redirect } from "@sveltejs/kit";
import { setError, superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { useAwait } from "$lib";

export async function load() {
	return {
		form: await superValidate(valibot(SignUpSchema))
	};
}

export const actions = {
	async default(event) {
		const form = await superValidate(event, valibot(SignUpSchema));

		if (form.data.pin !== ACCESS_PIN) {
			form.valid = false;
			form.errors.pin = ["PIN incorrecto."];
		}

		if (form.valid === false) {
			form.data.password = "";
			return fail(400, { form });
		}

		const user = await useAwait(async () => {
			return e
				.insert(e.User, {
					name: form.data.name,
					display_name: form.data["display-name"],
					email: form.data.email,
					hashed_password: await auth.bcrypt.hash(form.data.password)
				})
				.run(getClient());
		});

		if (user.failed) {
			if (user.error instanceof ConstraintViolationError) {
				if (user.error.message.includes("display_name")) {
					return setError(form, "display-name", "Ya existe un usuario con este nombre de usuario.");
				}

				if (user.error.message.includes("email")) {
					return setError(form, "email", "Ya existe un usuario con este correo electrónico.");
				}
			} 

			throw error(500, "No ha sido posible crear su cuenta, intente más tarde.");
		}

		throw redirect(303, auth.signInRoute);
	}
};
