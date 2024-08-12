import e, { getClient } from "@db";
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";

function sliceAndRest<T>(take: number, items: T[]) {
  return [items.slice(0, take), items.slice(take)];
}

export async function load() {
  const articles = await useAwait(() =>
    e.select(e.News, (news) => ({
      id: true,
      title: true,
      created_at: true,
      geographic_reach: true,
      topics: true,
      number: true,
      picture: { image_label: true, image_src: true, image_url: true },
      order_by: {
        expression: news.created_at,
        direction: e.DESC
      },
      limit: 6 + 8
    })).run(getClient())
  )

  if (articles.failed) {
    throw error(500, { message: "No ha sido posible encontrar los artículos destacados." });
  }

  const [featured, rest] = sliceAndRest(6, articles.data);

  return { featured, rest };
}