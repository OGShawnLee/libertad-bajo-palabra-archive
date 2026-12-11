
import e from "$lib/edgeql-js"
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";
import { createClient } from "edgedb";

export async function load() {
  const client = createClient();
  const result = await useAwait(() => 
    e.select(e.Article, (article) => ({
      id: true,
      title: true,
      content: true,
      created_at: true,
      image_url: true,
      image_description: true,
      image_src: true,
      geographic_reach: true,
      topics: true,
      order_by: {
        expression: article.created_at,
        direction: "DESC"
      }
    })).run(client)
  );

  if (result.failed) {
    throw error(500, { message: "No ha sido posible cargar noticias, intente más tarde." });
  }

  return { articles: result.data }
}
