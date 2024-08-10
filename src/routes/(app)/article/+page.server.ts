import auth from "@auth";
import e, { getClient } from "@db";
import { AuthTokenSchema } from "@schema/user";
import { error } from "@sveltejs/kit";
import { superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { useAwait } from "$lib";

export const actions = {
	"toggle-bookmark": async function (event) {
		const form = await superValidate(event, valibot(AuthTokenSchema));

		if (!form.valid) {
			throw error(400, { message: "Para crear/eliminar se necesita la id de su artículo." });
		}

		const currentUser = auth.getAuthToken(event.cookies);
		const bookmark = await useAwait(() =>
			e
				.insert(e.Bookmark, {
					article: e.select(e.Article, () => ({ filter_single: { id: form.data.id } })),
					author: e.select(e.User, () => ({ filter_single: { id: currentUser.id } }))
				})
				.unlessConflict((bookmark) => ({
					on: e.tuple([bookmark.article, bookmark.author]),
					else: e.delete(e.Bookmark, () => ({ filter_single: { id: bookmark.id } }))
				}))
				.run(getClient())
		);

		if (bookmark.failed) {
			throw error(500, { message: "No ha sido posible crear/eliminar marcador." });
		}
	}
};
