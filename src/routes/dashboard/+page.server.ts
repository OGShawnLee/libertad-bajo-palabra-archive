import auth from "@auth";
import e, { getClient } from "@db";
import { f, isNullish, useAwait } from "$lib";
import { error, fail, redirect } from "@sveltejs/kit";
import { superValidate } from "sveltekit-superforms";
import { AuthTokenSchema } from "@schema/user.js";
import { valibot } from "sveltekit-superforms/adapters";
import { ArticleSchema, ArticleUpdateSchema } from "@schema/article";
import { OpinionSchema, OpinionUpdateSchema } from "@schema/opinion";
import { parse } from "valibot";

const findDraftToUpdateFrom = e.params({ id: e.uuid, author_id: e.uuid }, ({ id, author_id }) =>
	e.select(e.Draft, (draft) => ({
		id: true,
		title: true,
		content: true,
		text: true,
		article: {
			id: true,
			picture: { id: true, image_id: true }
		},
		column: { id: true, title: true },
		picture: {
			id: true,
			image_id: true,
			image_key: true,
			image_url: true,
			image_label: true,
			image_src: true
		},
		is_different_article: true,
		is_different_opinion: true,
		is_different_picture: true,
		geographic_reach: true,
		topics: true,
		filter_single: e.op(
			e.op(draft.id, "=", id),
			"and",
			e.op(draft.author.id, "=", author_id)
		)
	}))
);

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
				columns: e.select(e.Column, (column) => ({
					id: true,
					title: true,
					created_at: true,
					last_updated_at: true,
					order_by: {
						expression: column.created_at,
						direction: e.DESC
					},
					filter: e.op(column.author.id, "=", e.uuid(currentUser.id))
				})),
				drafts: e.select(e.Draft, (draft) => ({
					id: true,
					title: true,
					article: { id: true },
					column: { id: true, title: true },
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
					can_be_published_as_notice: true,
					can_be_published_as_opinion: true,
					is_different_article: true,
					is_different_opinion: true,
					is_different_picture: true,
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
					filter: e.op(log.author.id, "=", e.uuid(currentUser.id)),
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
		console.log(res.error);
		throw error(500, { message: "No ha sido posible cargar dashboard." });
	}

	return res.data;
}

export const actions = {
	async publish(event) {
		const form = await superValidate(event, valibot(AuthTokenSchema));

		if (form.valid) {
			const currentUser = auth.getAuthToken(event.cookies);
			const result = await useAwait(async () => {
				const client = getClient();
				const draft = await e
					.select(e.Draft, (draft) => ({
						id: true,
						title: true,
						content: true,
						text: true,
						picture: {
							id: true,
							image_id: true,
							image_key: true,
							image_url: true,
							image_label: true,
							image_src: true
						},
						column: { id: true },
						geographic_reach: true,
						topics: true,
						can_be_published_as_notice: true,
						filter_single: e.op(
							e.op(draft.id, "=", e.uuid(form.data.id)),
							"and",
							e.op(draft.author.id, "=", e.uuid(currentUser.id))
						)
					}))
					.run(client);

				if (draft?.column) {
					const verified = parse(OpinionSchema, draft);
					const insert = await e.insert(e.Opinion, {
						column: e.select(e.Column, () => ({
							filter_single: { id: verified.column.id }
						})),
						draft: e.select(e.Draft, () => ({
							filter_single: { id: verified.id }
						})),
						author: e.select(e.User, () => ({
							filter_single: { id: currentUser.id }
						})),
						title: verified.title,
						content: verified.content,
						text: verified.text,
						picture: e.insert(e.ArticlePicture, {
							image: e.select(e.Image, () => ({
								filter_single: { id: verified.picture.image_id }
							})),
							image_label: verified.picture.image_label,
							image_src: verified.picture.image_src
						})
					})
						.run(client);
					return { id: insert.id, type: "OPINION" };
				}

				const verified = parse(ArticleSchema, draft);
				const insert = await e
					.insert(e.News, {
						draft: e.select(e.Draft, () => ({
							filter_single: { id: verified.id }
						})),
						author: e.select(e.User, () => ({
							filter_single: { id: currentUser.id }
						})),
						title: verified.title,
						content: verified.content,
						text: verified.text,
						geographic_reach: verified.geographic_reach,
						topics: verified.topics,
						picture: e.insert(e.ArticlePicture, {
							image: e.select(e.Image, () => ({
								filter_single: { id: verified.picture.image_id }
							})),
							image_label: verified.picture.image_label,
							image_src: verified.picture.image_src
						})
					})
					.run(client);
				return { id: insert.id, type: "ARTICLE" };
			});

			if (result.failed) {
				throw error(500, { message: "No ha sido posible publicar artículo." });
			}

			if (result.data.type === "ARTICLE") {
				throw redirect(303, f("/article/{0}", result.data.id));
			}

			throw redirect(303, f("/opinion/{0}", result.data.id));
		}
	},
	"update-opinion": async function (event) {
		const form = await superValidate(event, valibot(AuthTokenSchema));
		if (form.valid === false) return fail(400, { form });


		const currentUser = auth.getAuthToken(event.cookies);
		const result = await useAwait(async () => {
			const client = getClient();
			const draft = await findDraftToUpdateFrom.run(client, {
				id: form.data.id,
				author_id: currentUser.id
			});

			if (
				isNullish(draft) ||
				isNullish(draft.article) ||
				!draft.is_different_opinion && !draft.is_different_picture
			) return null;

			const { article: opinion, ...verified } = parse(OpinionUpdateSchema, draft);

			if (draft.is_different_picture) {
				return e.update(e.Opinion, () => ({
					set: {
						title: verified.title,
						content: verified.content,
						text: verified.text,
						updated_at: e.update(e.ArticlePicture, () => ({
							set: {
								image: e.select(e.Image, () => ({
									filter_single: { id: verified.picture.image_id }
								})),
								image_label: verified.picture.image_label,
								image_src: verified.picture.image_src
							},
							filter_single: { id: opinion.picture.id }
						})).updated_at,
						column: e.select(e.Column, () => ({
							filter_single: { id: verified.column.id }
						})),
					},
					filter_single: { id: opinion.id },
				})).run(client);
			}

			return e.update(e.Opinion, () => ({
				set: {
					title: verified.title,
					content: verified.content,
					text: verified.text,
					column: e.select(e.Column, () => ({
						filter_single: { id: verified.column.id }
					})),
				},
				filter_single: { id: opinion.id },
			})).run(client);
		});
		
		if (result.failed) {
			throw error(500, { message: "No ha sido posible actualizar opinión." });
		}

		if (result.data) {
			throw redirect(303, f("/opinion/{0}", result.data.id));
		}

		throw error(400, { message: "No ha sido posible actualizar opinión." });
	},
	async update(event) {
		const form = await superValidate(event, valibot(AuthTokenSchema));

		if (form.valid) {
			const currentUser = auth.getAuthToken(event.cookies);
			const result = await useAwait(async () => {
				const client = getClient();
				const draft = await findDraftToUpdateFrom.run(client, {
					id: form.data.id,
					author_id: currentUser.id
				});

				if (isNullish(draft) || isNullish(draft.article)) return null;

				const { article, ...verified } = parse(ArticleUpdateSchema, draft);
				const isSamePicture = article.picture.image_id === verified.picture.image_id;

				type Action =
					"ONLY-UPDATE-ARTICLE" |
					"ONLY-UPDATE-PICTURE" |
					"CREATE-PICTURE->UPDATE-ARTICLE" |
					"UPDATE-ALL";

				return client.transaction<{ action: Action, id: string } | void>(async (tx) => {
					if (draft.is_different_article) {
						if (!draft.is_different_picture) {
							await e.update(e.News, () => ({
								set: {
									title: verified.title,
									content: verified.content,
									text: verified.text,
									geographic_reach: verified.geographic_reach,
									topics: verified.topics,
								},
								filter_single: { id: article.id }
							})).run(tx);
							return { action: "ONLY-UPDATE-ARTICLE", id: article.id };
						}

						if (isSamePicture) {
							await e.update(e.ArticlePicture, () => ({
								set: {
									image_label: verified.picture.image_label,
									image_src: verified.picture.image_src
								},
								filter_single: { id: article.picture.id }
							})).run(tx);
							e.update(e.News, () => ({
								set: {
									title: verified.title,
									content: verified.content,
									text: verified.text,
									geographic_reach: verified.geographic_reach,
									topics: verified.topics
								},
								filter_single: { id: article.id }
							})).run(tx);
							return { action: "UPDATE-ALL", id: article.id };
						}

						await e.update(e.News, () => ({
							set: {
								title: verified.title,
								content: verified.content,
								text: verified.text,
								geographic_reach: verified.geographic_reach,
								topics: verified.topics,
								picture: e.insert(e.ArticlePicture, {
									image: e.select(e.Image, () => ({
										filter_single: { id: verified.picture.image_id }
									})),
									image_label: verified.picture.image_label,
									image_src: verified.picture.image_src
								})
							},
							filter_single: { id: article.id },
						})).run(tx);
						return { action: "UPDATE-ALL", id: article.id };
					}

					if (draft.is_different_picture) {
						if (isSamePicture) {
							await e.update(e.ArticlePicture, () => ({
								set: {
									image_label: verified.picture.image_label,
									image_src: verified.picture.image_src
								},
								filter_single: { id: article.picture.id }
							})).run(tx);
							return { action: "ONLY-UPDATE-PICTURE", id: article.id };
						}

						await e.update(e.News, () => ({
							set: {
								picture: e.insert(e.ArticlePicture, {
									image: e.select(e.Image, () => ({
										filter_single: { id: verified.picture.image_id }
									})),
									image_label: verified.picture.image_label,
									image_src: verified.picture.image_src
								})
							},
							filter_single: { id: article.id }
						})).run(tx);
						return { action: "CREATE-PICTURE->UPDATE-ARTICLE", id: article.id };
					}
				})
			});

			if (result.failed) {
				throw error(500, { message: "No ha sido posible actualizar noticia." });
			}

			if (result.data) {
				throw redirect(303, f("/article/{0}", result.data.id));
			}

			throw error(400, { message: "No ha sido posible actualizar noticia." });
		}
	},
	"delete-logs": async function (event) {
		const currentUser = auth.getAuthToken(event.cookies);
		const deleted = await useAwait(() =>
			e.delete(e.Log, (log) => ({
				filter: e.op(log.author.id, "=", e.uuid(currentUser.id))
			})).run(getClient())
		);

		if (deleted.failed) {
			throw error(500, { message: "No ha sido posible eliminar registros." });
		}
	},
	async delete(event) {
		const form = await superValidate(event, valibot(AuthTokenSchema));
		if (form.valid) {
			const currentUser = auth.getAuthToken(event.cookies);
			const deleted = await useAwait(() =>
				e.delete(e.Draft, (draft) => ({
					filter: e.op(
						e.op(draft.id, "=", e.uuid(form.data.id)),
						"and",
						e.op(draft.author.id, "=", e.uuid(currentUser.id)),
					)
				})).run(getClient())
			);

			if (deleted.failed) {
				throw error(500, { message: "No ha sido posible eliminar borrador." });
			}
		}
	}
};
