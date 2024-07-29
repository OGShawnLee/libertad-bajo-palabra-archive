import auth from "@auth";
import e, { getClient } from "@db";
import { ACCESS_PIN } from "$env/static/private";
import { SignUpSchema } from "@schema/user";
import { fail, redirect } from "@sveltejs/kit";
import { superValidate } from "sveltekit-superforms";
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
			return fail(500, { form });
		}

		throw redirect(303, auth.signInRoute);
	}
};
