import { redirect } from '@sveltejs/kit';

export async function GET(event) {
  const { error } = await event.locals.db.auth.signOut();
  
  if (error) {
    return redirect(303, "/auth/error");
  }

  return redirect(303, "/");
}