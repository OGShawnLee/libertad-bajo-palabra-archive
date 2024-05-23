import db from '$lib/db';
import { error } from '@sveltejs/kit';

export async function load() {
  const { data, error: failure } = await db.from("news")
    .select("id, title, created_at, content")
    .order("created_at", { ascending: false });

  if (failure) throw error(500, failure.details);

  return { collection: data };
}
