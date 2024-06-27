import e from "$lib/edgeql-js"
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";
import { createClient } from "edgedb";

export async function load(event) {
  const client = createClient();
  const result = await useAwait(() => 
    e.select(e.Article, () => ({
      id: true,
      title: true,
      content: true,
      created_at: true,
      updated_at: true,
      image_description: true,
      image_src: true,
      image_url: true,
      geographic_reach: true,
      filter_single: {
        id: event.params.id
      }
    })).run(client)
  );

  if (result.failed) {
    throw error(500, { message: "No ha sido posible cargar la noticia, intente más tarde." });
  }

  if (result.data) {
    return { article: result.data }
  }

  throw error(404, { message: "La noticia no existe." });
}
