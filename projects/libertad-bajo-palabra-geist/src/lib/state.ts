import type { CurrentUser } from "@auth";
import { createGlobalState } from "$lib";

export const UserState = createGlobalState<CurrentUser | null>("user");
