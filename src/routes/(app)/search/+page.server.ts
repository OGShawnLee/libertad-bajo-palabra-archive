import { SearchSchema } from '@schema/search';
import { superValidate } from 'sveltekit-superforms';
import { valibot } from 'sveltekit-superforms/adapters';

export async function load(event) {
	const form = await superValidate(event.url.searchParams, valibot(SearchSchema));

  console.log(form);

	return { form };
}
