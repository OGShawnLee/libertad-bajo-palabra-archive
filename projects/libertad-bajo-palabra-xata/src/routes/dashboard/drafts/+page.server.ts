import { getXataClient } from '$lib/db';
import { error } from '@sveltejs/kit';
import { useAwait } from 'malachite-ui/hooks';

export async function load() {
	const client = getXataClient();
	const result = await useAwait(() => {
		return client.db.draft.select(['*']).sort('xata.createdAt', 'desc').getAll();
	});

	if (result.failed) {
		throw error(500, {
			message: 'No ha sido posible cargar borradores, intente de nuevo mas tarde'
		});
	}

	return { drafts: result.data.toSerializable() };
}
