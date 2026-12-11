import e from "$lib/edgeql-js"
import { useAwait } from "$lib";
import { TopicLabel } from "$lib/schema.js";
import { error } from "@sveltejs/kit";
import { createClient } from "edgedb";
import { findArticlesByTopic } from "$lib/queries.js";

function isTopic(topic: string): topic is keyof typeof TopicLabel {
  return topic in TopicLabel;
}

export async function load(event) {
  const topic = event.params.topic.toUpperCase();
  if (isTopic(topic)) {
    const client = createClient();
    const result = await useAwait(() => 
      findArticlesByTopic(client, { topic })
    );
  
    if (result.failed) {
      throw error(500, { message: "No ha sido posible cargar noticias internacionales, intente más tarde." });
    }
  
    return { articles: result.data, category: TopicLabel[topic] }
  }

  throw error(404, { message: "La categoría no existe." });
}
