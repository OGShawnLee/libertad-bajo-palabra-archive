import e, { OpinionShape, getClient } from "@db";
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load(event) {
	const feed = await useAwait(() => {
		const opinion = e.select(e.Opinion, () => ({
			filter_single: { id: event.params.id }
		}));
		const featured = e.select(e.Opinion, (element) => ({
			filter: e.op(element.id, "!=", opinion.id),
			limit: 5,
			order_by: {
				expression: element.created_at,
				direction: e.DESC
			}
		}));
		const client = getClient({ current_user_id: event.locals.auth?.id });
		return e
			.select({
				opinion: e.select(opinion, () => ({
					id: true,
					column: { id: true, title: true },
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
						image_url: true,
						image_label: true,
						image_src: true
					},
					is_bookmarked: true,
					created_at: true,
					updated_at: true
				})),
				featured: e.select(featured, OpinionShape)
			})
			.run(client);
	});

	if (feed.failed) {
		throw error(500, { message: "No ha sido posible cargar artículo de opinión." });
	}

	if (feed.data.opinion) {
		return feed.data as NonNullableValues<typeof feed.data>;
	}

	throw error(404, { message: "No ha sido posible cargar artículo de opinión porque no existe." });
}
