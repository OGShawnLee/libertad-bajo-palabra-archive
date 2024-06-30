import type { GEOReach } from "$lib/interfaces";
import e from "$lib/edgeql-js";

export function findArticlesByGEOReach(reach: GEOReach, order: typeof e.ASC | typeof e.DESC = e.DESC) {
  return e.select(e.Article, (article) => ({
    id: true,
    title: true,
    content: true,
    created_at: true,
    image_url: true,
    image_description: true,
    image_src: true,
    geographic_reach: true,
    image_key: false,
    topics: true,
    filter: e.op(article.geographic_reach, "=", e.GEOReach[reach]),
    order_by: {
      expression: article.created_at,
      direction: order
    }
  }));
}
