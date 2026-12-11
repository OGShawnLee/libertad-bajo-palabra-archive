
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";
import { createClient } from "edgedb";
import { findArticlesByGEOReach } from "$lib/server/db";

export async function load() {
  const client = createClient();
  const result = await useAwait(() => 
    findArticlesByGEOReach("NATIONAL", "DESC").run(client)  
  );

  if (result.failed) {
    throw error(500, { message: "No ha sido posible cargar noticias nacionales, intente más tarde." });
  }

  return { articles: result.data }
}
