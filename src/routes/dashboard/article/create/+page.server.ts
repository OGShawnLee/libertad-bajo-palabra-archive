import { ArticleSchema } from '$lib/schema';
import { superValidate as useSuperValidate } from 'sveltekit-superforms';
import { valibot } from 'sveltekit-superforms/adapters';
import { fail, redirect } from '@sveltejs/kit';
import { getXataClient } from '$lib/db';

export async function load() {
	return {
		form: await useSuperValidate(valibot(ArticleSchema))
	};
}

export const actions = {
	async default(event) {
		const result = await useSuperValidate(event, valibot(ArticleSchema));

		if (!result.valid) {
			console.log(result)
			return fail(400, { form: result.data });
		}

		const client = getXataClient();
		const article = await client.db.article.create({
			title: result.data.title,
			content: result.data.content
		});

		throw redirect(303, '/article/' + article.id);
	}
};
