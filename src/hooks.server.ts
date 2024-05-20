import type { Handle } from '@sveltejs/kit'
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from '$env/static/public'
import { createServerClient } from '@supabase/ssr'
import { isNullish } from '$lib'
import { sequence } from '@sveltejs/kit/hooks'

const handleSupabase: Handle = async ({ event, resolve }) => {
  /**
   * Creates a Supabase client specific to this server request.
   *
   * The Supabase client gets the Auth token from the request cookies.
   */
  event.locals.db = createServerClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      get: (key) => event.cookies.get(key),
      /**
       * SvelteKit's cookies API requires `path` to be explicitly set in
       * the cookie options. Setting `path` to `/` replicates previous/
       * standard behavior.
       */
      set: (key, value, options) => {
        event.cookies.set(key, value, { ...options, path: '/' });
      },
      remove: (key, options) => {
        event.cookies.delete(key, { ...options, path: '/' });
      },
    },
  })

  /**
   * Unlike "supabase.auth.getSession()"", which returns the session _without_
   * validating the JWT, this function also calls "getUser()" to validate the
   * JWT before returning the session.
   */
  event.locals.getSafeSession = async () => {
    const [{ data: session }, { data: user, error }] = await Promise.all([
      event.locals.db.auth.getSession(),
      event.locals.db.auth.getUser(),
    ]);

    if (isNullish(session.session)) {
      return { session: null, user: null };
    }

    if (error) {
      // JWT validation has failed
      return { session: null, user: null };
    }

    return { session: session.session, user: user.user };
  }

  return resolve(event, {
    filterSerializedResponseHeaders(name) {
      /**
       * Supabase libraries use the `content-range` and `x-supabase-api-version`
       * headers, so we need to tell SvelteKit to pass it through.
       */
      return name === 'content-range' || name === 'x-supabase-api-version';
    },
  })
}

const handleAuthGuard: Handle = async ({ event, resolve }) => {
  const { session, user } = await event.locals.getSafeSession();

  event.locals.session = session;
  event.locals.user = user;

  return resolve(event);
}

const handleUnoCSSSvelteScoped: Handle = ({ event, resolve }) => {
  return resolve(event, {
    transformPageChunk(input) {
      return input.html.replace('%unocss-svelte-scoped.global%', 'unocss_svelte_scoped_global_styles');
    }
  });
}

export const handle: Handle = sequence(
  handleSupabase, 
  handleAuthGuard, 
  handleUnoCSSSvelteScoped
);
