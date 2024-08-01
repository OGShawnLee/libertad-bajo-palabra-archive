import { useAwait } from "$lib";
import e, { getClient } from "@db";
import { error } from "@sveltejs/kit";

export async function load(event) {
	const article = await useAwait(() =>
		e
			.select(e.News, (article) => ({
				id: true,
				author: {
					id: true,
					name: true,
					display_name: true
				},
        draft: { id: true },
				title: true,
				content: true,
				image: {
					id: true,
					image_key: true,
					image_url: true,
					image_label: article.image_details.image_label,
					image_src: article.image_details.image_src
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
