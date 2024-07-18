export function load(event) {
  event.depends("/auth/sign-out");
  return { user: event.locals.auth };
}