import type { LoadEvent } from "@sveltejs/kit"
import { createBrowserClient, createServerClient, isBrowser, parse } from '@supabase/ssr'
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from '$env/static/public'

export async function load(event) {
  /**
   * Declare a dependency so the layout can be invalidated, for example, on
   * session refresh.
   */
  event.depends('supabase:auth');

  const client = getBrowserOrServerClient(event);

  /**
   * It's fine to use `getSession` here, because on the client, `getSession` is
   * safe, and on the server, it reads `session` from the `LayoutData`, which
   * safely checked the session using `safeGetSession`.
   */
  const { data: { user } } = await client.auth.getUser();

  return { client, user }
}

function getBrowserOrServerClient(
  event: LoadEvent
): ReturnType<typeof createBrowserClient> | ReturnType<typeof createServerClient> {
  if (isBrowser()) {
    return createBrowserClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
      global: { fetch: event.fetch },
      cookies: {
        get(key) {
          return parse(document.cookie)[key];
        },
      },
    })
  } else {
    return createServerClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
      global: { fetch: event.fetch },
      cookies: {
        get() {
          return JSON.stringify(event.data?.session ?? {});
        },
      },
    })
  }
}