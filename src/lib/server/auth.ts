import type { AuthToken } from '$lib/schema';
import type { User } from '$lib/interfaces';
import createAuthClient from './mini-auth';
import e from "$lib/edgeql-js"
import { createClient } from "edgedb"
import { ACCESS_TOKEN, AUTH_COOKIE } from "$env/static/private"
import { AuthTokenSchema } from '$lib/schema';
import { safeParse } from "valibot";

export type CurrentUser = Pick<User, "id" | "display_name" | "name">

export default createAuthClient<AuthToken, CurrentUser>({
  ACCESS_TOKEN,
  AUTH_COOKIE,
  expiresIn: '3d',
  protectedRoutes: ["/dashboard"],
  isValidToken(payload): payload is AuthToken {
    return safeParse(AuthTokenSchema, payload).success;
  },
  findCurrentUser(payload) {
    const client = createClient();
    return e.select(e.User, () => ({
      id: true,
      display_name: true,
      name: true,
      filter_single: { display_name: payload.display_name }
    })).run(client);
  },
  checkAuthorization(payload, id) {
    return payload.display_name === id;
  },
  handle: {
    signInRoute: "/auth/sign-in",
    authRoutes: ["/auth/sign-in", "/auth/sign-up"],
  }
});
