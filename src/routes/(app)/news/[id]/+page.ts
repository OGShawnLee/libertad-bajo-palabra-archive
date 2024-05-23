import db from '$lib/db';
import { error } from '@sveltejs/kit';

export async function load(event) {
  const id = event.params.id;
  const { data, error: failure } = await db.from("news")
    .select("id, title, created_at, content")
    .filter("id", "eq", id)
    .single();

  if (failure) throw error(500, failure.details);

  return { article: data };
}
