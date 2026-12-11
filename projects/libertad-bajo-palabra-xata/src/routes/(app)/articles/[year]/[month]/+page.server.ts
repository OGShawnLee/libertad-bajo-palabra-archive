import { getXataClient } from '$lib/db';
import { error } from '@sveltejs/kit';
import { useAwait } from 'malachite-ui/hooks';
import { lte, gte } from '@xata.io/client';

function f(template: string, ...args: (string | number | boolean)[]) {
	return template.replace(/{([0-9]+)}/g, (match, index) => {
		return typeof args[index] === 'undefined' ? match : String(args[index]);
	});
}

export async function load(event) {
	const client = getXataClient();
  const { year, month } = event.params;
  const max = new Date(f('{0}-{1}-31T23:59:59Z', year, month));
  const min = new Date(f('{0}-{1}-01T00:00:00Z', year, month));
	const formatter = new Intl.DateTimeFormat('es-ES', {
		year: 'numeric',
		month: 'long'
	});
	const result = await useAwait(() => {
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
			.sort('xata.createdAt', 'desc')
			.getAll();
	});

	if (result.failed) {
		throw error(500, {
			message: 'No ha sido posible encontar noticias publicadas en ' + formatter.format(max)
		});
	}

	return {
		articles: result.data.toSerializable(),
		date: formatter.format(max)
	};
}
