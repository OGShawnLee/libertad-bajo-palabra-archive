import type { AuthToken } from '$lib/schema';
import createAuthClient from './mini-auth';
import { ACCESS_TOKEN, AUTH_COOKIE } from "$env/static/private"
import { AuthTokenSchema } from '$lib/schema';
import { safeParse } from "valibot";

export default createAuthClient<AuthToken>({
  ACCESS_TOKEN,
  AUTH_COOKIE,
  expiresIn: '3d',
  protectedRoutes: ["/dashboard"],
  isValidToken(payload): payload is AuthToken {
    return safeParse(AuthTokenSchema, payload).success;
  },
  handle: {
    signInRoute: "/auth/sign-in",
    authRoutes: ["/auth/sign-in", "/auth/sign-up"],
  }
});
