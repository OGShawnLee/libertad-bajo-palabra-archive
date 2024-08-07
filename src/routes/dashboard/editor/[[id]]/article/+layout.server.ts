import auth from "@auth";
import e, { getClient } from "@db";
import { f, isNullish, useAwait } from "$lib";
import { error, redirect } from "@sveltejs/kit";

export async function load(event) {
	if (isNullish(event.params.id)) return;

	const currentUser = auth.getAuthToken(event.cookies);
	const id = event.params.id;
	const draft = await useAwait(() =>
		e
			.select(e.Draft, (draft) => ({
				id: true,
				title: true,
				content: true,
				column: { id: true },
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
			.run(getClient())
	);

	if (draft.failed) {
		throw error(500, "No ha sido posible encontrar el borrador.");
	}

	if (draft.data) {
		if (draft.data.column) {
			throw redirect(303, f("/dashboard/editor/{0}/opinion/start"));
		}
		
		return { draft: draft.data };
	}

	throw error(404, "No ha sido posible encontrar el borrador porque no existe.");
}
