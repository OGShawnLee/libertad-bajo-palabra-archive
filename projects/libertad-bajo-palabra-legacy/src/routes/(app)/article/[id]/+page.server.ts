import { useAwait } from "$lib";
import { createClient } from "edgedb";
import { getArticle } from "$lib/queries.js";
import { error } from "@sveltejs/kit";

export async function load(event) {
  const client = createClient();
  const result = await useAwait(() =>
    getArticle(client, { id: event.params.id })
  );

  if (result.failed) {
    throw error(500, { message: "No ha sido posible cargar la noticia, intente más tarde." });
  }

  if (result.data.article) {
    return result.data as { 
      article: NonNullable<typeof result.data.article>, 
      featured: typeof result.data.featured,
      related: typeof result.data.related
    };
  }

  throw error(404, { message: "La noticia no existe." });
}
