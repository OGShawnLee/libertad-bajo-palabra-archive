import auth from '@auth';
import e, { getClient } from '@db';
import { isNullish, useAwait } from '$lib';
import { error } from '@sveltejs/kit';
import { ColumnSchema } from '@schema/column';
import { fail, superValidate as useSuperValidate } from 'sveltekit-superforms';
import { valibot } from 'sveltekit-superforms/adapters';
import { updateColumn } from "$lib/queries"

export async function load(event) {
  const id = event.params.id;
  const res = await useAwait(() =>
    e.select(e.Column, () => ({
      id: true,
      author: { id: true, display_name: true, name: true },
      title: true,
      content: true,
      created_at: true,
      filter_single: { id }
    })).run(getClient())
  );

  if (res.failed) {
    throw error(500, { message: 'No ha sido posible cargar columna.' });
  }

  if (isNullish(res.data)) {
    throw error(404, { message: 'Columna no encontrada.' });
  }

  return { column: res.data, form: await useSuperValidate(res.data, valibot(ColumnSchema)) };
}

export const actions = {
  async default(event) {
    const form = await useSuperValidate(event, valibot(ColumnSchema));

    if (!form.valid) {
      return fail(400, { form });
    }

    const currentUser = auth.getAuthToken(event.cookies);
    const res = await findColumnWithOwnerCheck(event.params.id, currentUser.id);

    if (res.failed) {
      throw error(500, { message: 'No ha sido posible encontrar columna.' });
    }

    if (res.data.is_not_owner) {
      throw error(403, { message: 'No tienes permisos para editar esta columna.' });
    }

    if (isNullish(res.data.column)) {
      throw error(404, { message: 'Columna no encontrada.' });
    }

    const updated = await useAwait(() =>
      // ? For some reason, the same query using the query builder throws a too nested error.
      updateColumn(getClient(), { id: event.params.id, title: form.data.title, content: form.data.content })
    )

    if (updated.failed) {
      return fail(500, { form });
    }
  }
}

function findColumnWithOwnerCheck(column_id: string, current_user_id: string) {
  return useAwait(() => {
    const column = e.select(e.Column, () => ({ filter_single: { id: column_id } }));
    return e.with([column], e.select({
      column,
      is_not_owner: e.op("not", e.op(column.author.id, "=", e.uuid(current_user_id)))
    })).run(getClient());
  });
}
