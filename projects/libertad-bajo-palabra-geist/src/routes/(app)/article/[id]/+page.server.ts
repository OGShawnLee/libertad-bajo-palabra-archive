import e, { ArticleShape, getClient } from "@db";
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load(event) {
	const feed = await useAwait(() => {
		const article = e.select(e.News, () => ({
			filter_single: { id: event.params.id }
		}));
		const featured = e.select(e.News, (element) => ({
			filter: e.op(element.id, "!=", article.id),
			limit: 5,
			order_by: {
				expression: element.created_at,
				direction: e.DESC
			}
		}));
		const related = e.select(e.News, (element) => ({
			filter: e.op(
				e.op(element.id, "!=", article.id),
				"and",
				e.op(
					e.op(element.id, "not in", featured.id),
					"and",
					e.op(
						e.op(
							e.op(element.id, "!=", article.id),
							"and",
							e.op(element.geographic_reach, "=", article.geographic_reach)
						),
						"and",
						e.op(element.created_at, "<", article.created_at)
					)
				)
			),
			limit: 8,
			order_by: {
				expression: element.created_at,
				direction: e.DESC
			}
		}));
		const client = getClient({ current_user_id: event.locals.auth?.id });
		return e
			.select({
				article: e.select(article, () => ({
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
					is_bookmarked: true,
					created_at: true,
					updated_at: true
				})),
				featured: e.select(featured, ArticleShape),
				related: e.select(related, ArticleShape)
			})
			.run(client);
	});

	if (feed.failed) {
		throw error(500, { message: "No ha sido posible cargar noticia." });
	}

	if (feed.data.article) {
		return {
			article: feed.data.article,
			featured: feed.data.featured,
			related: feed.data.related
		};
	}

	throw error(404, { message: "No ha sido posible cargar noticia porque no existe." });
}
