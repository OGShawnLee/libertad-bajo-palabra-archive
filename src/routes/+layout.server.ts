import auth from '$lib/server/auth.js';

export async function load(event) {
  event.depends("/auth/sign-out");

  const currentUser = await auth.findCurrentUser(event.cookies);

  return { currentUser: currentUser.failed ? null : currentUser.data };
}