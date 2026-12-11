import auth from '@auth';
import e from '$lib/edgeql-js';
import { createClient } from 'edgedb';
import { isNullish, useAwait } from '$lib';
import { error } from '@sveltejs/kit';
import { UserSchema } from '@schema/user';
import { fail, superValidate as useSuperValidate } from 'sveltekit-superforms';
import { valibot } from 'sveltekit-superforms/adapters';

export async function load(event) {
	const result = await useAwait(() => {
		const client = createClient();
		return e
			.select(e.User, (author) => ({
				id: true,
				image_key: true,
				image_url: true,
				name: true,
				display_name: true,
				biography: true,
				location: true,
				created_at: true,
				articles: e.select(e.Article, (article) => ({
					id: true,
					title: true,
					created_at: true,
					image_url: true,
					image_label: true,
					geographic_reach: true,
					topics: true,
					filter: e.op(article.author.id, '=', author.id),
					limit: 4,
					order_by: {
						expression: article.created_at,
						direction: 'DESC'
					}
				})),
				filter_single: { display_name: event.params.display_name }
			}))
			.run(client);
	});

	if (result.failed) {
		throw error(500, 'No ha sido posible encontrar autor.');
	}

	if (isNullish(result.data)) {
		throw error(404, 'Autor no encontrado.');
	}

	return { user: result.data, form: await useSuperValidate(result.data, valibot(UserSchema)) };
}

export const actions = {
	async default(event) {
		const can = await auth.can(event.cookies, event.params.display_name);
		if (can === false) {
			return fail(403, { message: 'No tienes permisos para realizar esta acción.' });
		}

		const form = await useSuperValidate(event, valibot(UserSchema));

		if (form.valid === false) return fail(400, { form });

		const client = createClient();
		const result = await useAwait(() =>
			e
				.update(e.User, () => ({
					set: {
						name: form.data.name,
						location: form.data.location,
						biography: form.data.biography
					},
					filter_single: { display_name: event.params.display_name }
				}))
				.run(client)
		);

		if (result.failed) {
			return fail(500, { form, message: 'No ha sido posible actualizar perfil.' });
		}

		return { form };
	}
};
