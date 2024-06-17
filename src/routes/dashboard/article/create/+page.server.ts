import { ArticleSchema } from '$lib/schema';
import { superValidate as useSuperValidate } from 'sveltekit-superforms';
import { valibot } from 'sveltekit-superforms/adapters';
import { fail, redirect } from '@sveltejs/kit';
import { getXataClient } from '$lib/db';
import { useAwait } from 'malachite-ui/hooks';

export async function load() {
	return {
		form: await useSuperValidate(valibot(ArticleSchema))
	};
}

export const actions = {
	async publish(event) {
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
	},
	async draft(event) {
		const validation = await useSuperValidate(event, valibot(ArticleSchema));

		if (!validation.valid) {
			console.log(validation)
			return fail(400, { form: validation.data });
		}

		const client = getXataClient();
		const result = await useAwait(() => {
			return client.db.draft.create({
				title: validation.data.title,
				content: validation.data.content,
			});
		});

		if (result.failed) {
			return fail(500, { form: validation.data });
		}

		throw redirect(303, '/dashboard/drafts');
	}
};
