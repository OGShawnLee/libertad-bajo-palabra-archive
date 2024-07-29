import type { AuthToken } from "@schema/user";
import type { User } from "$lib/interfaces";
import createAuthClient from "./mini-auth";
import e, { getClient } from "@db";
import { ACCESS_TOKEN, AUTH_COOKIE } from "$env/static/private";
import { AuthTokenSchema } from "@schema/user";
import { safeParse } from "valibot";

export type CurrentUser = Pick<User, "id" | "display_name" | "name">;

export default createAuthClient<AuthToken, CurrentUser>({
	ACCESS_TOKEN,
	AUTH_COOKIE,
	expiresIn: "3d",
	protectedRoutes: ["/dashboard"],
	isValidToken(payload): payload is AuthToken {
		return safeParse(AuthTokenSchema, payload).success;
	},
	findCurrentUser(payload) {
		const client = getClient();
		return e
			.select(e.User, () => ({
				id: true,
				display_name: true,
				name: true,
				filter_single: { id: payload.id }
			}))
			.run(client);
	},
	checkAuthorization(payload, id) {
		return payload.id === id;
	},
	handle: {
		signInRoute: "/auth/sign-in",
		authRoutes: ["/auth/sign-in", "/auth/sign-up"]
	}
});
