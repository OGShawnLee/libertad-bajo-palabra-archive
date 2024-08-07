import auth from "@auth";
import e, { PictureShape, getClient } from "@db";
import { UserSchema } from "@schema/user";
import { isNullish, useAwait } from '$lib';
import { error } from "@sveltejs/kit";
import { fail, superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";

export async function load(event) {
  const author = await useAwait(() =>
    e.select(e.User, (author) => ({
      id: true,
      name: true,
      display_name: true,
      location: true,
      biography: true,
      created_at: true,
      articles: e.select(e.News, (news) => ({
        id: true,
        title: true,
        created_at: true,
        geographic_reach: true,
        topics: true,
        picture: PictureShape,
        filter: e.op(news.author.id, "=", author.id),
        limit: 8,
        order_by: {
          expression: news.created_at,
          direction: e.DESC
        },
      })),
      opinions: e.select(e.Opinion, (opinion) => ({
        id: true,
        title: true,
        created_at: true,
        author: { id: true, name: true, display_name: true },
        column: { id: true, title: true },
        picture: PictureShape,
        filter: e.op(opinion.author.id, "=", author.id),
        limit: 8,
        order_by: {
          expression: opinion.created_at,
          direction: e.DESC
        }
      })),
      filter_single: { display_name: event.params.display_name }
    })).run(getClient())
  );

  if (author.failed) {
    throw error(500, { message: "No ha sido posible encontrar el perfil del autor." });
  }

  if (isNullish(author.data)) {
    throw error(404, { message: "Autor no existe." });
  }

  return {
    author: author.data,
    form: await superValidate(author.data, valibot(UserSchema))
  };
}

export const actions = {
  async default(event) {
    const currentUser = await auth.getcurrentUser(event.cookies);
    if (currentUser.display_name !== event.params.display_name) {
      throw error(403, { message: 'No tienes permisos para realizar esta acción.' });
    }

    const form = await superValidate(event, valibot(UserSchema));
    if (form.valid === false) return fail(400, { form });

    const result = await useAwait(() =>
      e.update(e.User, () => ({
        set: {
          name: form.data.name,
          location: form.data.location,
          biography: form.data.biography
        },
        filter_single: { display_name: event.params.display_name }
      })).run(getClient())
    );

    if (result.failed) {
      throw error(500, { message: 'No ha sido posible actualizar perfil.' });
    }
  }
};