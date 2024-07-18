import auth from '$lib/server/auth.js';

export async function load(event) {
  event.depends("/auth/sign-out");

  const user = await auth.getCurrentUser(event.cookies);

  return { user: user.failed ? null : user.data };
}