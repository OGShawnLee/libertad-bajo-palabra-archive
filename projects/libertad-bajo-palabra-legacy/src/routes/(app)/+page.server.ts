
import e from "$lib/edgeql-js"
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";
import { createClient } from "edgedb";
import { getLandingArticles } from "$lib/queries";

export async function load() {
  const client = createClient();
  const result = await useAwait(() => 
    getLandingArticles(client)
  );

  if (result.failed) {
    throw error(500, { message: "No ha sido posible cargar noticias, intente más tarde." });
  }

  return result.data;
}
