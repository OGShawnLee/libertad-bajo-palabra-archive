import auth from "@auth";
import e, { getClient } from "@db";
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load(event) {
	const currentUser = auth.getAuthToken(event.cookies);
	const res = await useAwait(() =>
		e
			.select({
				metrics: e.select(e.Metrics.Author, (metrics) => ({
					article_count: true,
					column_count: true,
					draft_count: true,
					log_count: true,
					news_count: true,
					opinion_count: true,
					filter_single: e.op(metrics.author.id, "=", e.uuid(currentUser.id))
				})),
				drafts: e.select(e.Draft, (draft) => ({
					id: true,
					title: true,
					image: { id: true, image_label: true, image_src: true, image_url: true, is_orphan: true },
					geographic_reach: true,
					topics: true,
					created_at: true,
					updated_at: true,
					can_be_published_as_notice: true,
					can_be_published_as_opinion: true,
					filter: e.op(draft.author.id, "=", e.uuid(currentUser.id)),
					order_by: {
						expression: draft.created_at,
						direction: e.DESC
					}
				})),
				logs: e.select(e.Log, (log) => ({
					id: true,
					action: true,
					record: { id: true, title: true },
					created_at: true,
					order_by: {
						expression: log.created_at,
						direction: e.DESC
					},
					limit: 15
				})),
				members: e.select(e.User, (user) => ({
					id: true,
					name: true,
					display_name: true,
					order_by: {
						expression: user.created_at,
						direction: e.DESC
					}
				}))
			})
			.run(getClient())
	);

	if (res.failed) {
		throw error(500, { message: "No ha sido posible cargar dashboard." });
	}

	return res.data;
}
