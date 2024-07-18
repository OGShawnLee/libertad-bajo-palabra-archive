import auth from "$lib/server/auth"
import { SignInSchema } from "$lib/schema";
import { fail } from "@sveltejs/kit";
import { superValidate as useSuperValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";

export async function load() {
  return {
    form: await useSuperValidate(valibot(SignInSchema))
  }
}

export const actions = {
  async default(event) {
    const form = await useSuperValidate(event, valibot(SignInSchema));

    if (form.valid) {
      auth.setAuthCookie(event.cookies, { email: form.data.email });
      return { form }
    }

    form.data.password = "";

    return fail(400, { form })
  }
}