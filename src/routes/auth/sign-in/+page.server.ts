import auth from '@auth';
import e, { getClient } from '@db';
import { SignInSchema } from '@schema/user';
import { fail, redirect } from '@sveltejs/kit';
import { superValidate } from 'sveltekit-superforms';
import { valibot } from 'sveltekit-superforms/adapters';
import { useAwait } from '$lib';

export async function load() {
	return {
		form: await superValidate(valibot(SignInSchema))
	};
}

export const actions = {
	async default(event) {
		const form = await superValidate(event, valibot(SignInSchema));

		if (form.valid === false) {
			form.data.password = '';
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
			form.valid = false;
			form.data.password = '';
			return fail(500, { form, error: 'Error al iniciar sesión.' });
		}

		if (user.data) {
			const match = await auth.bcrypt.compare(form.data.password, user.data.hashed_password);

			if (match) {
				auth.setAuthCookie(event.cookies, {
					id: user.data.id,
				});
				throw redirect(303, '/dashboard');
			}

			form.valid = false;
			form.data.password = '';
			form.errors.password = ['Contraseña incorrecta.'];
			return fail(400, { form });
		}

		return fail(400, { form, message: 'Usuario no encontrado.' });
	}
};