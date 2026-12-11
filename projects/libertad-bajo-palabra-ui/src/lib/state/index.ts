import type { CurrentUser } from '$lib/server/auth';
import { createGlobalState } from '$lib';

export const UserState = createGlobalState<CurrentUser | null>('user');
