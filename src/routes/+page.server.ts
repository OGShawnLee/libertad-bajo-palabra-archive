import { getXataClient } from "$lib/db"

export async function load() {
  const client = getXataClient();
  const articles = await client.db.article.select(["*"])
    .sort("xata.createdAt", "desc")
    .getAll();

  return { articles: articles.toSerializable() }
}