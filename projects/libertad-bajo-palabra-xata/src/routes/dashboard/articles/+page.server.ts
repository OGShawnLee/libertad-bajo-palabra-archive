import { getXataClient } from '$lib/db';
import { error } from '@sveltejs/kit';
import { useAwait } from 'malachite-ui/hooks';

export async function load() {
	const client = getXataClient();
	const result = await useAwait(() => {
		return client.db.article.select(['*']).sort('xata.createdAt', 'desc').getAll();
	});

	if (result.failed) {
		throw error(500, {
			message: 'No ha sido posible cargar noticias, intente de nuevo mas tarde'
		});
	}

	return { articles: result.data.toSerializable() };
}
