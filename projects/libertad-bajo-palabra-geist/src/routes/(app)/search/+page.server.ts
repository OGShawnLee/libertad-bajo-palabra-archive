import { getClient } from "@db";
import { SearchSchema } from "@schema/search";
import { superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { useAwait } from "$lib";
import {
	searchArticles,
	searchArticlesWithGEOReach,
	searchArticlesWithGEOReachAndTopics,
	searchArticlesWithTopics,
} from "$lib/queries"

export async function load(event) {
	const form = await superValidate(event.url.searchParams, valibot(SearchSchema));

	if (form.valid === false || form.data.term === null) {
		return { form, articles: [] };
	}

	const { "geographic-reach": reach, term, topics } = form.data;
	const result = await useAwait(() => {
		const hasReach = reach !== "ANY";
		const hasTopics = topics.length > 0 && !topics.includes("ANY");
		const client = getClient();

		if (hasTopics) {
			const finalTopics = topics.filter((topic) => topic !== "ANY");

			if (hasReach) {
				return searchArticlesWithGEOReachAndTopics(client, { term, reach, topics: finalTopics });
			}

			return searchArticlesWithTopics(client, { term, topics: finalTopics });
		}

		if (hasReach) {
			return searchArticlesWithGEOReach(client, { term, reach });
		}

		return searchArticles(client, { term });
	});

	return { form, articles: result.failed ? [] : result.data };
}
