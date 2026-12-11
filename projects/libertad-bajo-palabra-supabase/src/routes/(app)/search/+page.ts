import db from "$lib/db";
import { error } from "@sveltejs/kit";

export async function load(event) {
	const term = event.url.searchParams.get("term") ?? "";
	let query = db.from("news").select("id, title, created_at, content");

	if (term) {
		query = query.textSearch("fulltext_search", term, {
			type: "websearch",
			config: "spanish"
		});
	}

	query = query.order("created_at", { ascending: false });

	const { data, error: err } = await query;

	if (err) throw error(500, { message: err.message });

	return { collection: data, term };
}
