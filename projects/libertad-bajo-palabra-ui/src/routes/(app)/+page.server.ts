import { useAwait } from "$lib";
import e, { createClient } from "$lib/edgeql-js";

export async function load(event) {
  const client = createClient();
  const res = await useAwait(() => {
    const featured = e.select(e.Article, (article) => ({ limit: 5, order_by: { expression: article.created_at, direction: "DESC" } }));
    return e.select({
      featured: e.select(featured, () => ({
        id: true,
        image_url: true,
        image_key: true,
        image_src: true,
        image_label: true,
        title: true,
        content: true,
        created_at: true,
        geographic_reach: true,
        topics: true
      }))
    }).run(client);
  })

  if (res.failed) return;

  return res.data;
}