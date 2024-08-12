import auth from "@auth";
import e, { getClient } from "@db";
import { uploadFile, uploadthing } from "@uploadthing";
import { StepTwoSchema } from "@schema/article";
import { redirect } from "@sveltejs/kit";
import { fail, superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { f, isNullish, useAwait } from "$lib";

export async function load(event) {
	const data = await event.parent();

	if (data.draft) {
		return {
			form: await superValidate(
				{
					"image-label": data.draft.picture?.image_label ?? data.draft.title + ".",
					"image-url": data.draft.picture?.image_url,
					"image-key": data.draft.picture?.image_key,
					"image-src": data.draft.picture?.image_src ?? "WEB"
				},
				valibot(StepTwoSchema)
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

		const form = await superValidate(event, valibot(StepTwoSchema));

		if (form.valid === false) {
			return fail(400, { form });
		}

		const currentUser = await auth.getcurrentUser(event.cookies);
		const id = event.params.id;
		const client = getClient();

		if (isNullish(form.data.image) && isNullish(form.data["image-key"])) {
			return fail(400, { form });
		}

		if (form.data.image) {
			const image = await uploadFile(form.data.image);

			if (form.data["image-key"]) {
				// TODO: Add CRON Job for deleting orphan images
			}

			if (image.error) {
				return fail(500, { form });
			}

			const updated = await useAwait(() =>
				e
					.update(e.Draft, (draft) => ({
						set: {
							picture: e.insert(e.DraftPicture, {
								image: e.insert(e.Image, {
									image_url: image.data.url,
									image_key: image.data.key
								}),
								image_label: form.data["image-label"],
								image_src: form.data["image-src"]
							})
						},
						filter_single: e.op(
							e.op(draft.id, "=", e.uuid(id)),
							"and",
							e.op(draft.author.id, "=", e.uuid(currentUser.id))
						)
					}))
					.run(client)
			);

			if (updated.failed) {
				uploadthing.deleteFiles(image.data.key);
				return fail(500, { form });
			}

			if (isNullish(updated.data)) {
				return fail(500, { form });
			}

			throw redirect(303, f("/dashboard/editor/{0}/article/categories", updated.data.id));
		}

		if (form.data["image-key"]) {
			const image_key = form.data["image-key"];
			const updated = await useAwait(() => 
				e.update(e.Draft, (draft) => ({
					set: {
						updated_at: e.update(e.DraftPicture, (picture) => ({
							set: {
								image_label: form.data["image-label"],
								image_src: form.data["image-src"]
							},
							filter_single: e.op(picture.image_key, "=", image_key),
						})).updated_at,
					},
					filter_single: e.op(
						e.op(draft.id, "=", e.uuid(id)),
						"and",
						e.op(draft.author.id, "=", e.uuid(currentUser.id))
					)
				})).run(client)
			);

			if (updated.failed) {
				return fail(500, { form });
			}

			if (isNullish(updated.data)) {
				return fail(404, { form });
			}
		}
	}
};
