import e, { createClient } from '$lib/edgeql-js';
import { isNullish, useAwait } from '$lib';
import { error } from '@sveltejs/kit';

export async function load(event) {
	const article = await useAwait(() =>
		e
			.select(e.Article, () => ({
				id: true,
				title: true,
				author: { id: true, display_name: true, name: true },
				draft: { id: true },
				content: true,
				image_url: true,
				image_label: true,
				image_src: true,
				geographic_reach: true,
				topics: true,
				created_at: true,
				updated_at: true,
				filter_single: { id: event.params.id }
			}))
			.run(createClient())
	);

	if (article.failed) {
		throw error(500, { message: 'No ha sido posible cargar articulo.' });
	}

	if (isNullish(article.data)) {
		throw error(404, { message: 'Articulo no encontrado.' });
	}

	return { article: article.data };
}
