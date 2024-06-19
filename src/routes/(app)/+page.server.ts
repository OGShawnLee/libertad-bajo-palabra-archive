import e from "$lib/edgeql-js";
import { error } from "@sveltejs/kit";
import { useAwait } from "$lib";
import { createClient } from "edgedb";

export async function load() {
	const client = createClient();
	const result = await useAwait(() => {
		return e
			.select(e.Article, (article) => ({
				id: true,
				title: true,
				content: true,
				created_at: true,
				image_description: true,
				image_url: true,
				order_by: {
					expression: article.created_at,
					direction: e.DESC
				}
			}))
			.run(client);
	});

	if (result.failed) {
		throw error(500, { message: "No ha sido posible cargar las noticias. Intente más tarde." });
	}

	return { articles: result.data };
}
