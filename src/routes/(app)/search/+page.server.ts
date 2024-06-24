import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";
import { createClient } from "edgedb";
import { searchArticles } from "./searchArticles.query"

function isNullish(value: unknown): value is null | undefined {
  return value === null || value === undefined;
}

function isEmptyString(value: string): boolean {
  return value.trim() === "";
}

export async function load(event) {
  const term = event.url.searchParams.get("term");
  
  if (isNullish(term) || isEmptyString(term)) {
    return { articles: [], count: 0, term: "" }
  }

  const client = createClient();
  const collection = await useAwait(() => searchArticles(client, { term }));

  if (collection.failed) {
    throw error(500, { message: "No ha sido posible cargar las noticias, intente más tarde." });
  }

  return { articles: collection.data, count: collection.data.length, term }
}
