import auth from "@auth";
import e, { OpinionShape, getClient } from "@db";
import { ColumnSchema } from "@schema/column";
import { isNullish, useAwait } from '$lib';
import { error } from "@sveltejs/kit";
import { fail, superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { OpinionSchema } from "@schema/opinion.js";

export async function load(event) {
  const column = await useAwait(() =>
    e
      .select(e.Column, () => ({
        id: true,
        author: {
          id: true,
          name: true,
          display_name: true
        },
        title: true,
        content: true,
        created_at: true,
        last_issued_at: true,
        opinions: e.select(e.Opinion, (opinion) => ({
          ...OpinionShape(opinion),
          filter: e.op(opinion.column.id, "=", e.uuid(event.params.id)),
          order_by: {
            expression: opinion.created_at,
            direction: e.DESC,
          },
          limit: 8
        })),
        filter_single: { id: event.params.id }
      }))
      .run(getClient())
  );

  if (column.failed) {
    throw error(500, { message: "No ha sido posible cargar columna." });
  }

  if (column.data) {
    return {
      column: column.data,
      form: await superValidate(column.data, valibot(ColumnSchema))
    };
  }

  throw error(404, { message: "No ha sido posible cargar columna porque no existe." });
}

export const actions = {
  async default(event) {
    const form = await superValidate(event, valibot(ColumnSchema));
    if (form.valid === false) return fail(400, { form });

    const currentUser = auth.getAuthToken(event.cookies);
    const result = await useAwait(() =>
      e.update(e.Column, (column) => ({
        set: {
          title: form.data.title,
          content: form.data.content
        },
        filter_single: e.op(
          e.op(column.id, '=', e.uuid(event.params.id)),
          'and',
          e.op(column.author.id, '=', e.uuid(currentUser.id)),
        )
      })).run(getClient())
    );

    if (result.failed) {
      throw error(500, { message: 'No ha sido posible actualizar columna.' });
    }
  }
}