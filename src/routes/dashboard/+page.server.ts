
import auth from '$lib/server/auth.js';
import e, { createClient } from '$lib/edgeql-js';
import { error } from '@sveltejs/kit';
import { useAwait } from '$lib';

export const ssr = false;

export async function load(event) {
  const currentUser = auth.getAuthToken(event.cookies);
  const res = await useAwait(() => {
    const client = createClient();
    return e.select({
      state: e.select(e.User, (user) => ({
        draft_count: true,
        log_count: true,
        filter_single: e.op(user.id, '=', e.uuid(currentUser.id)),
      })),
      drafts: e.select(e.Draft, (draft) => ({
        id: true,
        title: true,
        created_at: true,
        updated_at: true,
        image_url: true,
        image_label: true,
        geographic_reach: true,
        topics: true,
        author: {
          id: true,
          name: true,
          display_name: true
        },
        filter: e.op(draft.author.id, '=', e.uuid(currentUser.id)),
        order_by: [{
          expression: draft.updated_at,
          direction: "DESC"
        }, {
          expression: draft.created_at,
          direction: "DESC"
        }]
      })),
      logs: e.select(e.Log, (log) => ({
        id: true,
        created_at: true,
        action: true,
        article: { id: true, title: true },
        filter: e.op(log.author.id, '=', e.uuid(currentUser.id)),
        order_by: {
          expression: log.created_at,
          direction: "DESC"
        },
        limit: 10
      })),
      members: e.select(e.User, (author) => ({
        id: true,
        avatar_url: true,
        display_name: true,
        name: true,
        order_by: {
          expression: author.created_at,
          direction: "DESC"
        }
      })),
    }).run(client);
  })

  if (res.failed) {
    throw error(500, 'No ha sido posible cargar usuarios.');
  }

  return res.data;
}