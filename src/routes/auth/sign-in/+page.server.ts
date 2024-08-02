import auth from "@auth";
import e, { getClient } from "@db";
import { SignInSchema } from "@schema/user";
import { error, fail, redirect } from "@sveltejs/kit";
import { setError, superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { useAwait } from "$lib";

export async function load() {
	return {
		form: await superValidate(valibot(SignInSchema))
	};
}

export const actions = {
	async default(event) {
		const form = await superValidate(event, valibot(SignInSchema));

		if (form.valid === false) {
			form.data.password = "";
			return fail(400, { form });
		}

		const user = await useAwait(() => {
			return e
				.select(e.User, () => ({
					id: true,
					display_name: true,
					name: true,
					hashed_password: true,
					filter_single: { email: form.data.email }
				}))
				.run(getClient());
		});

		if (user.failed) {
			form.data.password = "";
			throw error(500, { message: "No ha sido posible iniciar sesión, intente de nuevo más tarde." });
		}

		if (user.data) {
			const match = await auth.bcrypt.compare(form.data.password, user.data.hashed_password);

			if (match) {
				auth.setAuthCookie(event.cookies, {
					id: user.data.id
				});
				throw redirect(303, "/dashboard");
			}

			form.data.password = "";
			throw error(400, { message: "Credenciales incorrectas, intente de nuevo." })
		}

		form.data.password = "";
		throw error(400, { message: "Credenciales incorrectas, intente de nuevo." })
	}
};
