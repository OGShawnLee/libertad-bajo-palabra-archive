import db from '$lib/db';
import { fail, redirect } from '@sveltejs/kit';

export const actions = {
  async default(event) {
    const form = await event.request.formData();
    const title = form.get("title") as string;
    const content = form.get("content") as string;

    if (title.trim().length == 0 || content.trim().length == 0) {
      return fail(400);
    }

    const { error } = await db.from("news").insert([{ title, content }]);

    if (error) {
      return {
        status: 500,
        body: { error: error.message }
      };
    }

    return redirect(303, "/");
  }
};