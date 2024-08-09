import auth from "@auth";
import e, { getClient } from "@db";
import { f, isNullish, useAwait } from "$lib";
import { error, redirect } from "@sveltejs/kit";

export async function load(event) {
	if (isNullish(event.params.id)) return;

	const currentUser = auth.getAuthToken(event.cookies);
	const id = event.params.id;
	const needDraft = event.url.searchParams.has("need-draft");

	if (needDraft) {
		const draft = await useAwait(() => {
			const article = e.select(e.Article, (article) => ({
				filter_single: e.op(
					e.op(article.id, "=", e.uuid(id)),
					"and",
					e.op(article.author.id, "=", e.uuid(currentUser.id))
				)
			}));
			const draft = e.insert(e.Draft, {
				author: article.author,
				title: article.title,
				content: article.content,
				text: article.text,
				picture: e.insert(e.DraftPicture, {
					image: article.picture.image,
					image_label: article.picture.image_label,
					image_src: article.picture.image_src,
				}),
				geographic_reach: article.geographic_reach,
				topics: article.topics,
			});
			const updated = e.update(e.Article, () => ({
				set: { draft },
				filter_single: { id: article.id }
			}));
			return e.select(updated, () => ({
				draft: {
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
					topics: true
				}
			}))
			.run(getClient())
			.then((article) => article?.draft);
		});

		if (draft.failed) {
			throw error(500, "No ha sido posible crear borrador a partir de artículo.");
		}

		if (draft.data) {
			if (draft.data.column) {
				throw redirect(303, f("/dashboard/editor/{0}/opinion/start", draft.data.column.id));
			}

			return { draft: draft.data };
		}

		throw error(404, "No ha sido posible crear borrador a partir de artículo porque no existe.");
	}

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
			throw redirect(303, f("/dashboard/editor/{0}/opinion/start", draft.data.column.id));
		}

		return { draft: draft.data };
	}

	throw error(404, "No ha sido posible encontrar el borrador porque no existe.");
}
