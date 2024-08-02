import auth from "@auth";
import e, { getClient } from "@db";
import { ColumnSchema } from "@schema/column";
import { fail, redirect } from "@sveltejs/kit";
import { superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { f, useAwait } from "$lib";

export async function load() {
  return {
    form: await superValidate(valibot(ColumnSchema))
  };
}

export const actions = {
  async default(event) {
    const form = await superValidate(event, valibot(ColumnSchema));

    if (form.valid === false) {
      return fail(400, { form });
    }

    const currentUser = await auth.getcurrentUser(event.cookies);
    const column = await useAwait(() =>
      e.insert(e.Column, {
        author: e.select(e.User, () => ({ filter_single: { id: currentUser.id } })),
        title: form.data.title,
        content: form.data.content
      }).run(getClient())
    );

    if (column.failed) {
      return fail(500, { form });
    }

    throw redirect(303, f("/column/{0}", column.data.id));
  }
};