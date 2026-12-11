import auth from '@auth';
import e, { createClient } from '$lib/edgeql-js';
import { ColumnSchema } from '@schema/column';
import { f, useAwait } from '$lib';
import { superValidate as useSuperValidate } from 'sveltekit-superforms';
import { valibot } from 'sveltekit-superforms/adapters';
import { fail, error, redirect } from '@sveltejs/kit';

export async function load() {
  return { form: await useSuperValidate(valibot(ColumnSchema)) };
}

export const actions = {
  async default(event) {
    const form = await useSuperValidate(event, valibot(ColumnSchema));

    if (!form.valid) {
      return fail(400, { form });
    }

    const currentUser = auth.getAuthToken(event.cookies);
    const columnResult = await useAwait(() => e.insert(e.Column, {
      author: e.select(e.User, () => ({ filter_single: { id: currentUser.id } })),
      title: form.data.title,
      content: form.data.content
    }).run(createClient()));

    console.log(columnResult);

    if (columnResult.failed) {
      throw error(500, { message: 'No ha sido posible crear columna.' });
    }

    throw redirect(303, f('/column/{0}', columnResult.data.id));
  }
}