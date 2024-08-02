import { useAwait } from "$lib";
import e, { getClient } from "@db";
import { error } from "@sveltejs/kit";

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
        filter_single: { id: event.params.id }
      }))
      .run(getClient())
  );

  if (column.failed) {
    throw error(500, { message: "No ha sido posible cargar columna." });
  }

  if (column.data) {
    return { column: column.data };
  }

  throw error(404, { message: "No ha sido posible cargar columna porque no existe." });
}
