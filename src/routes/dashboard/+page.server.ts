import type { Client } from 'edgedb';
import auth from '@auth';
import e, { createClient } from '$lib/edgeql-js';
import { error, redirect } from '@sveltejs/kit';
import { f, isNullish, useAwait } from '$lib';
import { isUUID } from '@schema/core';

export async function load(event) {
	const currentUser = auth.getAuthToken(event.cookies);
	const res = await useAwait(() => {
		const client = createClient();
		return e
			.select({
				statistics: e.select({
					article_count: e.select(
						e.count(
							e.select(e.Article, (article) => ({
								filter: e.op(article.author.id, '=', e.uuid(currentUser.id))
							}))
						)
					),
					column_count: e.select(
						e.count(
							e.select(e.Column, (column) => ({
								filter: e.op(column.author.id, '=', e.uuid(currentUser.id))
							}))
						)
					),
					draft_count: e.select(
						e.count(
							e.select(e.Draft, (draft) => ({
								filter: e.op(draft.author.id, '=', e.uuid(currentUser.id))
							}))
						)
					),
					log_count: e.select(
						e.count(
							e.select(e.Log, (log) => ({
								filter: e.op(log.author.id, '=', e.uuid(currentUser.id))
							}))
						)
					)
				}),
				articles: e.select(e.Article, (article) => ({
					id: true,
					title: true,
					created_at: true,
					updated_at: true,
					image_url: true,
					image_label: true,
					geographic_reach: true,
					topics: true,
					filter: e.op(article.author.id, '=', e.uuid(currentUser.id)),
					order_by: [
						{
							expression: article.updated_at,
							direction: 'DESC'
						},
						{
							expression: article.created_at,
							direction: 'DESC'
						}
					]
				})),
				columns: e.select(e.Column, (column) => ({
					id: true,
					title: true,
					content: true,
					created_at: true,
					updated_at: true,
					filter: e.op(column.author.id, '=', e.uuid(currentUser.id)),
					order_by: [
						{
							expression: column.updated_at,
							direction: 'DESC'
						},
						{
							expression: column.created_at,
							direction: 'DESC'
						}
					]
				})),
				drafts: e.select(e.Draft, (draft) => ({
					id: true,
					title: true,
					created_at: true,
					updated_at: true,
					image_url: true,
					image_label: true,
					geographic_reach: true,
					topics: true,
					filter: e.op(draft.author.id, '=', e.uuid(currentUser.id)),
					can_be_published: true,
					is_published: true,
					order_by: [
						{
							expression: draft.updated_at,
							direction: 'DESC'
						},
						{
							expression: draft.created_at,
							direction: 'DESC'
						}
					],
					limit: 10
				})),
				logs: e.select(e.Log, (log) => ({
					id: true,
					created_at: true,
					action: true,
					record: {
						id: true,
						title: true,
						is_article: e.op(log.record.__type__.name, '=', 'default::Article'),
						is_column: e.op(log.record.__type__.name, '=', 'default::Column'),
					},
					filter: e.op(log.author.id, '=', e.uuid(currentUser.id)),
					order_by: {
						expression: log.created_at,
						direction: 'DESC'
					},
					limit: 10
				})),
				members: e.select(e.User, (author) => ({
					id: true,
					image_url: true,
					display_name: true,
					name: true,
					order_by: {
						expression: author.created_at,
						direction: 'DESC'
					}
				}))
			})
			.run(client);
	});

	if (res.failed) {
		throw error(500, 'No ha sido posible cargar usuarios.');
	}

	return res.data;
}

export const actions = {
	async publish(event) {
		const data = await event.request.formData();
		const id = data.get('id');

		if (!isUUID(id)) {
			throw error(400, { message: 'La ID del borrador es invalida' });
		}

		const currentUser = auth.getAuthToken(event.cookies);
		const client = createClient();
		const draft = await findDraftWithOwnerCheck(id, currentUser.id, client);

		if (draft.failed) {
			throw error(500, { message: 'No ha sido posible encontrar el borrador.' });
		}

		if (draft.data.is_not_owner) {
			throw error(403, { message: 'No tienes permisos para publicar este borrador.' });
		}

		if (!draft.data.draft.can_be_published) {
			throw error(400, {
				message: 'No es posible publicar este borrador porque no puede ser publicado aun'
			});
		}

		if (draft.data.draft.is_published) {
			const article = await useAwait(() => {
				const draft = e.select(e.Draft, () => ({ filter_single: { id } }));
				return e.update(e.Article, (article) => ({
					set: {
						title: draft.title,
						content: draft.content,
						image_url: draft.image_url,
						image_key: draft.image_key,
						image_label: draft.image_label,
						image_src: draft.image_src,
						geographic_reach: draft.geographic_reach,
						topics: draft.topics
					},
					filter_single: e.op(article.draft.id, '=', draft.id)
				})).run(client);
			});

			if (article.failed) {
				throw error(500, { message: 'No ha sido posible actualizar el articulo.' });
			}

			if (isNullish(article.data)) {
				throw error(500, { message: 'No ha sido posible encontrar el articulo a actualizar.' });
			}

			throw redirect(303, f('/article/{0}', article.data.id));
		}

		const article = await useAwait(() => {
			const draft = e.select(e.Draft, () => ({ filter_single: { id } }));
			return e
				.insert(e.Article, {
					draft,
					author: draft.author,
					title: draft.title,
					content: draft.content,
					image_url: draft.image_url,
					image_key: draft.image_key,
					image_label: draft.image_label,
					image_src: draft.image_src,
					geographic_reach: draft.geographic_reach,
					topics: draft.topics
				})
				.run(client);
		});

		if (article.failed) {
			throw error(500, { message: 'No ha sido posible publicar el borrador.' });
		}

		throw redirect(303, f('/article/{0}', article.data.id));
	}
};

function findDraftWithOwnerCheck(id: string, currentUser: string, client: Client) {
	const draft = e.select(e.Draft, () => ({ filter_single: { id } }));
	return useAwait(() =>
		e
			.with(
				[draft],
				e.select({
					is_not_owner: e.select(e.op('not', e.op(draft.author.id, '=', e.uuid(currentUser)))),
					draft: e.select({
						can_be_published: draft.can_be_published,
						is_published: draft.is_published
					})
				})
			)
			.run(client)
	);
}
