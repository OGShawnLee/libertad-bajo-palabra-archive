import e, { getClient } from "@db";
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load() {
  const articles = await useAwait(() =>
    e.select(e.News, (news) => ({
      id: true,
      title: true,
      created_at: true,
      geographic_reach: true,
      topics: true,
      picture: { id: true, image_label: true, image_src: true, image_url: true },
      order_by: {
        expression: news.created_at,
        direction: e.DESC
      }
    })).run(getClient())
  )

  if (articles.failed) {
    throw error(500, { message: "No ha sido posible encontrar los artículos destacados." });
  }

  return {
    articles: articles.data
  };
}