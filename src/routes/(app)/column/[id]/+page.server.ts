import e, { createClient } from '$lib/edgeql-js';
import { isNullish, useAwait } from '$lib';
import { error } from '@sveltejs/kit';

export async function load(event) {
  const id = event.params.id;
  const res = await useAwait(() =>
    e.select(e.Column, () => ({
      id: true,
      author: { id: true, display_name: true, name: true },
      title: true,
      content: true,
      filter_single: { id }
    })).run(createClient())
  );

  if (res.failed) {
    throw error(500, { message: 'No ha sido posible cargar columna.' });
  }

  if (isNullish(res.data)) {
    throw error(404, { message: 'Columna no encontrada.' });
  }

  return { column: res.data };
}