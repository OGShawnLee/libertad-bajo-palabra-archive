import type { AuthToken } from "$lib/schema"
import { createGlobalState } from "$lib";

export const UserState = createGlobalState<AuthToken | null>("user");
