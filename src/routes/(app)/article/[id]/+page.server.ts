import e from '$lib/edgeql-js'
import { useAwait } from '$lib';
import { createClient } from 'edgedb';
import { error } from '@sveltejs/kit';

export async function load(event) {
  const client = createClient();
  const result = await useAwait(() => {
    return e.select(e.Article, () => ({
      id: true,
      title: true,
      content: true,
      image_url: true,
      image_description: true,
      image_source: true,
      created_at: true,
      filter_single: {
        id: event.params.id
      }
    })).run(client);
  });

  if (result.failed) {
    throw error(500, { message: "No ha sido posible cargar la noticia. Intente más tarde." })
  }

  if (result.data) {
    event.setHeaders({ 'Cache-Control': 'max-age=3600' });
    return { article: result.data };
  }

  throw error(404, { message: "La noticia no existe." });
}