import { getXataClient } from '$lib/db';
import { error } from '@sveltejs/kit';
import { isNullish } from 'malachite-ui/predicate';
import { useAwait } from 'malachite-ui/hooks';

export async function load(event) {
	const client = getXataClient();
	const result = await useAwait(() => {
		return client.db.article.select(['*']).filter('id', event.params.id).getFirst();
	});

	if (result.failed) {
		throw error(500, { message: 'No ha sido posible encontrar noticia' });
	}

	if (isNullish(result.data)) {
		throw error(404, { message: 'Noticia no ha sido encontrada' });
	}

	return { article: result.data.toSerializable() };
}
