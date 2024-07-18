import auth from "$lib/server/auth"
import { ACCESS_PIN } from "$env/static/private";
import { SignUpSchema } from "$lib/schema";
import { fail } from "@sveltejs/kit";
import { superValidate as useSuperValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";

export async function load() {
  return {
    form: await useSuperValidate(valibot(SignUpSchema))
  }
}

export const actions = {
  async default(event) {
    const form = await useSuperValidate(event, valibot(SignUpSchema));

    if (form.data.pin !== ACCESS_PIN) {
      form.valid = false;
      form.errors.pin = ["PIN incorrecto."];
    }

    if (form.valid) {
      auth.setAuthCookie(event.cookies, { email: form.data.email });
      return { form }
    }

    form.data.password = "";

    return fail(400, { form })
  }
}