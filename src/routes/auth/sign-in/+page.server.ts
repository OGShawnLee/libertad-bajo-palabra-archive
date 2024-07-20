import auth from "$lib/server/auth"
import e from "$lib/edgeql-js";
import { createClient } from "edgedb";
import { SignInSchema } from "$lib/schema";
import { fail, redirect } from "@sveltejs/kit";
import { superValidate as useSuperValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { useAwait } from "$lib";

export async function load() {
  return {
    form: await useSuperValidate(valibot(SignInSchema))
  }
}

export const actions = {
  async default(event) {
    const form = await useSuperValidate(event, valibot(SignInSchema));

    if (form.valid === false) {
      form.data.password = "";
      return fail(400, { form })
    }

    const user = await useAwait(() => {
      const client = createClient();
      return e.select(e.User, () => ({
        id: true,
        display_name: true,
        name: true,
        hashed_password: true,
        filter_single: { email: form.data.email }
      })).run(client);
    });

    if (user.failed) {
      form.valid = false;
      form.data.password = "";
      return fail(500, { form, error: "Error al iniciar sesión." });
    }

    if (user.data) {
      const match = await auth.bcrypt.compare(form.data.password, user.data.hashed_password);

      if (match) {
        auth.setAuthCookie(event.cookies, { 
          id: user.data.id,
          display_name: user.data.display_name 
        });
        throw redirect(303, "/dashboard");
      }

      form.valid = false;
      form.data.password = "";
      form.errors.password = ["Contraseña incorrecta."];
      return fail(400, { form });
    }

    return fail(400, { form, message: "Usuario no encontrado." });
  }
}