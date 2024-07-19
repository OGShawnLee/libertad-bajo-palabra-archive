
import e, { createClient } from '$lib/edgeql-js';
import { error } from '@sveltejs/kit';
import { useAwait } from '$lib';

export async function load() {
  const res = await useAwait(() => {
    const client = createClient();
    return e.select(e.User, (user) => ({
      id: true,
      avatar_url: true,
      display_name: true,
      name: true,
      order_by: {
        expression: user.created_at,
        direction: "DESC"
      }
    })).run(client);
  })

  if (res.failed) {
    throw error(500, 'No ha sido posible cargar usuarios.');
  }

  return { team: res.data };
}