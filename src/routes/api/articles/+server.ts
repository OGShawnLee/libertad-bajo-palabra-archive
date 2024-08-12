import e, { ArticleShape, getClient } from "@db";
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";
import { sendAPIData } from "$lib/hooks";

export async function GET(event) {
	const offset = event.url.searchParams.get("offset");
	const index = event.url.searchParams.get("index");

	if (offset && offset.match(/^\d+$/)) {
		const articles = await useAwait(() => {
			const articles = e.select(e.News, (news) => ({
				order_by: {
					expression: news.created_at,
					direction: e.DESC
				},
				offset: Number(offset),
				limit: 8
			}));
			return e.select(articles, ArticleShape).run(getClient());
		});

		if (articles.failed) {
			throw error(500, { message: "No ha sido posible encontrar más artículos." });
		}

		return sendAPIData({ data: articles.data, complete: articles.data.length < 8 });
	}

	if (index && index.match(/^\d+$/)) {
		const articles = await useAwait(() => {
			const articles = e.select(e.News, (news) => ({
				order_by: {
					expression: news.created_at,
					direction: e.DESC
				},
				filter: e.op(news.number, "<", Number(index)),
				limit: 8
			}));
			return e.select(articles, ArticleShape).run(getClient());
		});

		if (articles.failed) {
			throw error(500, { message: "No ha sido posible encontrar más artículos." });
		}

		return sendAPIData({ data: articles.data, complete: articles.data.length < 8 });
	}

	return new Response(null, { status: 400 });
}
