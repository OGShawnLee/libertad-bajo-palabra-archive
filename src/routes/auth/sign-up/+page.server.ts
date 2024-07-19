import auth from "$lib/server/auth"
import e from "$lib/edgeql-js";
import { createClient } from "edgedb"
import { ACCESS_PIN } from "$env/static/private";
import { SignUpSchema } from "$lib/schema";
import { fail, redirect } from "@sveltejs/kit";
import { superValidate as useSuperValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { useAwait } from "$lib";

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

    if (form.valid === false) {
      form.data.password = "";
      return fail(400, { form });
    }

    const user = await useAwait(async () => {
      const client = createClient();
      return e.insert(e.User, {
        name: form.data.name,
        display_name: form.data["display-name"],
        email: form.data.email,
        hashed_password: await auth.bcrypt.hash(form.data.password)
      }).run(client);
    })
    
    if (user.failed) {
      return fail(500, { form });
    }

    throw redirect(303, auth.signInRoute);
  }
}