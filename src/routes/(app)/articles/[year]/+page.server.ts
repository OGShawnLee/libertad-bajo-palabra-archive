import { getXataClient } from '$lib/db';
import { error } from '@sveltejs/kit';
import { useAwait } from 'malachite-ui/hooks';
import { lte, gte } from '@xata.io/client';

export async function load(event) {
	const client = getXataClient();
	const result = await useAwait(() => {
    const max = new Date(event.params.year + '-12-31T01:23:59Z');
    const min = new Date(event.params.year +'-01-01T01:00:00Z');
		return client.db.article
			.select(['*'])
			.filter({
				$all: [
					{
            'xata.createdAt': lte(max)
					},
					{
            'xata.createdAt': gte(min)
					}
				]
			})
      .sort("xata.createdAt", "desc")
			.getAll();
	});

	if (result.failed) {
		throw error(500, { message: 'No ha sido posible encontar noticias publicadas en el año ' + event.params.year });
	}

	return { articles: result.data.toSerializable(), year: event.params.year };
}
