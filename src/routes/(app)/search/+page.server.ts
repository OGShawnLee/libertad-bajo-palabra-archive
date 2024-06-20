import e from "$lib/edgeql-js";
import { createClient } from "edgedb";
import { error, fail, redirect } from "@sveltejs/kit";
import { useAwait } from "malachite-ui/hooks";
import { isEmpty, isNullish } from "malachite-ui/predicate";

function f(template: string, ...args: (string | number | boolean)[]) {
	return template.replace(/{([0-9]+)}/g, (match, index) => {
		return typeof args[index] === "undefined" ? match : String(args[index]);
	});
}

interface SearchResult {
	id: string;
	title: string;
	content: string;
	image_url: string;
	image_description: string;
	created_at: Date;
	score: number;
}

export async function load(event) {
	const term = event.url.searchParams.get("term");

	if (isNullish(term) || isEmpty(term)) {
		return { articles: [], count: 0, term: "" };
	}

	const client = createClient();
	const result = await useAwait(() => {
		return client.query<SearchResult>(`
      with res := (
        select fts::search(Article, '${term}', language := 'spa')
      )
      select res.object { id, title, content, created_at, image_url, image_description, score := res.score }
      order by res.object.created_at desc
    `);
	});

	if (result.failed) {
		throw error(500, { message: "No ha sido posible cargar las noticias. Intente más tarde." });
	}

	return { articles: result.data, count: result.data.length, term };
}
