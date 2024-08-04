import e, { getClient } from "@db";
import { TopicEnumeration, isTopic } from "@schema/article"
import { f, useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load(event) {
  const topic = event.params.topic.toUpperCase();

  if (!isTopic(topic)) {
    throw error(400, { message: "Categoría debe ser uno de los valores permitidos." });
  }

  const articles = await useAwait(() => 
    e.select(e.News, (news) => ({
      id: true,
      title: true,
      created_at: true,
      geographic_reach: true,
      topics: true,
      picture: { id: true, image_label: true, image_src: true, image_url: true },
      filter: e.op(e.Topic[topic], "in", e.array_unpack(news.topics)),
      order_by: {
        expression: news.created_at,
        direction: e.DESC
      },
    })).run(getClient())
  ); 

  const label = TopicEnumeration[topic];
  if (articles.failed) {
    throw error(500, { message: f("No ha sido posible encontrar noticias de {0}.", label) });
  }

  return {
    articles: articles.data,
    topic: label
  };
}