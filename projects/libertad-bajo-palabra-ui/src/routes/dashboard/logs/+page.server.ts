import auth from '$lib/server/auth.js';
import e, { createClient } from '$lib/edgeql-js';
import { error } from '@sveltejs/kit';
import { useAwait } from '$lib';

export async function load(event) {
	const currentUser = auth.getAuthToken(event.cookies);
	const res = await useAwait(() => {
		const client = createClient();
		return e
			.select(e.Log, (log) => ({
				id: true,
				created_at: true,
				action: true,
				record: {
					id: true,
					title: true,
					is_article: e.op(log.record.__type__.name, '=', 'default::Article'),
					is_column: e.op(log.record.__type__.name, '=', 'default::Column'),
				},
				filter: e.op(log.author.id, '=', e.uuid(currentUser.id)),
				order_by: {
					expression: log.created_at,
					direction: 'DESC'
				}
			}))
			.run(client);
	});

	if (res.failed) {
		throw error(500, { message: 'No ha sido posible obtener sus registros.' });
	}

	return { logs: res.data };
}
