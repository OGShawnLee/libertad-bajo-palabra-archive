import e, { getClient } from "@db";
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load() {
  const opinions = await useAwait(() =>
    e.select(e.Opinion, (news) => ({
      id: true,
      title: true,
      created_at: true,
      author: {
        id: true,
        name: true,
        display_name: true,
      },
      column: { 
        id: true, 
        title: true
      },
      picture: { 
        id: true, 
        image_label: true, 
        image_src: true, 
        image_url: true 
      },
      order_by: {
        expression: news.created_at,
        direction: e.DESC
      }
    })).run(getClient())
  )

  if (opinions.failed) {
    throw error(500, { message: "No ha sido posible encontrar opiniones." });
  }

  return {
    opinions: opinions.data
  };
}