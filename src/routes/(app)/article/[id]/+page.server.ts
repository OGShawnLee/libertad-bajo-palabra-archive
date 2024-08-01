import { useAwait } from "$lib";
import e, { getClient } from "@db";
import { error } from "@sveltejs/kit";

export async function load(event) {
	const article = await useAwait(() =>
		e
			.select(e.News, () => ({
				id: true,
				author: {
					id: true,
					name: true,
					display_name: true
				},
				draft: { id: true },
				title: true,
				content: true,
				picture: {
					id: true,
					image_key: true,
					image_url: true,
					image_label: true,
					image_src: true
				},
				geographic_reach: true,
				topics: true,
				created_at: true,
				updated_at: true,
				filter_single: { id: event.params.id }
			}))
			.run(getClient())
	);

	if (article.failed) {
		throw error(500, { message: "No ha sido posible cargar noticia." });
	}

	if (article.data) {
		return { article: article.data };
	}

	throw error(404, { message: "No ha sido posible cargar noticia porque no existe." });
}
