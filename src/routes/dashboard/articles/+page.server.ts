import e from "$lib/edgeql-js";
import { error } from "@sveltejs/kit";
import { useAwait } from "$lib";
import { createClient } from "edgedb";

export async function load() {
	const client = createClient();
	const result = await useAwait(() => {
		return e
			.select(e.Article, (draft) => ({
				id: true,
				title: true,
				content: true,
				image_url: true,
				image_description: true,
				image_source: true,
				created_at: true,
				order_by: {
					expression: draft.created_at,
					direction: e.DESC
				}
			}))
			.run(client);
	});

	if (result.failed) {
		throw error(500, { message: "No ha sido posible cargar borradores. Intente más tarde." });
	}

	return { articles: result.data };
}
