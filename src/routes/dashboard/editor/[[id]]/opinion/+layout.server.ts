import auth from "@auth";
import e, { getClient } from "@db";
import { isNullish, useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load(event) {
	const currentUser = auth.getAuthToken(event.cookies);
	const columns = e.select(e.Column, (column) => ({
		filter: e.op(column.author.id, "=", e.uuid(currentUser.id)),
		order_by: {
			expression: column.title,
			direction: e.DESC
		}
	}));

	if (isNullish(event.params.id)) {
		const result = await useAwait(() => 
			e.select(columns, () => ({
				id: true, 
				title: true
			})).run(getClient())
		);
		if (result.failed) {
			throw error(500, "No ha sido posible encontrar sus columnas.");
		}
		return { columns: result.data };
	}
	
	const id = event.params.id;
	const result = await useAwait(() => 
		e.select({
			columns: e.select(columns, () => ({
				id: true, 
				title: true
			})),
			draft: e.select(e.Draft, (draft) => ({
				id: true,
				title: true,
				content: true,
        "column-id": draft.column.id,
				picture: {
					id: true,
					image_key: true,
					image_url: true,
					image_label: true,
					image_src: true
				},
				geographic_reach: true,
				topics: true,
				filter_single: e.op(
					e.op(draft.id, "=", e.uuid(id)),
					"and",
					e.op(draft.author.id, "=", e.uuid(currentUser.id))
				)
			}))
		}).run(getClient())
	);

	if (result.failed) {
		throw error(500, "No ha sido posible encontrar el borrador.");
	}

	if (result.data.draft) {
		return result.data as NonNullableValues<typeof result.data>;
	}

	throw error(404, "No ha sido posible encontrar el borrador porque no existe.");
}
