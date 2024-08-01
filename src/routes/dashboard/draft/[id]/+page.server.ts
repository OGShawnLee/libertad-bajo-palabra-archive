import auth from "@auth";
import e, { getClient } from "@db";
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load(event) {
	const currentUser = auth.getAuthToken(event.cookies);
	const draft = await useAwait(() =>
		e
			.select(e.Draft, (draft) => ({
				id: true,
				author: {
					id: true,
					name: true,
					display_name: true
				},
				title: true,
				content: true,
				image: {
					id: true,
					image_key: true,
					image_url: true,
					image_label: draft.image_details.image_label,
					image_src: draft.image_details.image_src
				},
				geographic_reach: true,
				topics: true,
				created_at: true,
				updated_at: true,
				filter_single: e.op(
					e.op(draft.id, "=", e.uuid(event.params.id)),
					"and",
					e.op(draft.author.id, "=", e.uuid(currentUser.id))
				)
			}))
			.run(getClient())
	);

	if (draft.failed) {
		throw error(500, { message: "No ha sido posible cargar borrador." });
	}

	if (draft.data) {
		return { draft: draft.data };
	}

	throw error(404, { message: "No ha sido posible cargar borrador porque no existe." });
}
