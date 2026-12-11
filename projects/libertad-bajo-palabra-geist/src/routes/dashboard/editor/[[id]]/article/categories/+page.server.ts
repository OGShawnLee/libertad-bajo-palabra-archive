import auth from "@auth";
import e, { getClient } from "@db";
import { StepThreeSchema } from "@schema/article";
import { fail, redirect } from "@sveltejs/kit";
import { superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { isNullish, useAwait } from "$lib";

export async function load(event) {
	const { draft } = await event.parent();

	if (draft) {
		return {
			form: await superValidate(
				{
					"geographic-reach": draft.geographic_reach,
					topics: draft.topics
				},
				valibot(StepThreeSchema)
			)
		};
	}

	throw redirect(303, "/dashboard/editor/article/start");
}

export const actions = {
	async default(event) {
		if (isNullish(event.params.id)) {
			throw redirect(303, "/dashboard/editor/article/start");
		}

		const form = await superValidate(event, valibot(StepThreeSchema));
		if (form.valid === false) {
			return fail(400, { form });
		}

		const currentUser = await auth.getcurrentUser(event.cookies);
		const id = event.params.id;
		const updated = await useAwait(() =>
			e
				.update(e.Draft, (draft) => ({
					set: {
						geographic_reach: form.data["geographic-reach"],
						topics: form.data.topics
					},
					filter_single: e.op(
						e.op(draft.id, "=", e.uuid(id)),
						"and",
						e.op(draft.author.id, "=", e.uuid(currentUser.id))
					)
				}))
				.run(getClient())
		);

		if (updated.failed) {
			return fail(500, { form });
		}

		if (isNullish(updated.data)) {
			return fail(404, { form });
		}
	}
};
