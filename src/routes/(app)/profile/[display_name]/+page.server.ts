import sanitize from 'sanitize-html';
import e from '$lib/edgeql-js';
import { createClient } from 'edgedb';
import { isNullish, useAwait } from '$lib';
import { error } from '@sveltejs/kit';
import { UserSchema } from "$lib/schema"
import { fail, superValidate as useSuperValidate } from 'sveltekit-superforms';
import { valibot } from 'sveltekit-superforms/adapters';
import auth from '$lib/server/auth.js';

export async function load(event) {
  const result = await useAwait(() => {
    const client = createClient();
    return e.select(e.User, () => ({
      id: true,
      image_key: true,
      image_url: true,
      name: true,
      display_name: true,
      biography: true,
      location: true,
      created_at: true,
      filter_single: { display_name: event.params.display_name }
    })).run(client);
  });

  
  if (result.failed) {
    throw error(500, 'No ha sido posible encontrar autor.');
  }

  if (isNullish(result.data)) {
    throw error(404, 'Autor no encontrado.');
  }

  return { profile: result.data, form: await useSuperValidate(result.data, valibot(UserSchema)) };
}

export const actions = {
  async default(event) {
    const can = await auth.can(event.cookies, event.params.display_name);
    if (can === false) {
      return fail(403, { message: "No tienes permisos para realizar esta acción." });
    }

    const form = await useSuperValidate(event, valibot(UserSchema));

    if (form.valid === false) return fail(400, { form })

    const client = createClient();
    const result = await useAwait(() =>
      e.update(e.User, () => ({
        set: {
          name: form.data.name,
          location: form.data.location,
          biography: form.data.biography
        },
        filter_single: { display_name: event.params.display_name }
      })).run(client))

    if (result.failed) {
      return fail(500, { form, message: "No ha sido posible actualizar perfil." });
    }

    return { form }
  }
}