import { fail, redirect } from '@sveltejs/kit';
import { loginSchema } from '$lib/valibot'
import { superValidate as useSuperValidate } from 'sveltekit-superforms'
import { valibot } from 'sveltekit-superforms/adapters'

export async function load() {
  return { 
    form: await useSuperValidate(valibot(loginSchema))
  };
}

export const actions = {
  async default(event) {
    const result = await useSuperValidate(event, valibot(loginSchema));

    if (result.valid == false) {
      return fail(400, { form: result.data });
    }
    
    const { error } = await event.locals.db.auth.signInWithPassword({
      email: result.data.email,
      password: result.data.password,
    });

    if (error) {
      return fail(500, { form: result.data, error: error.message });
    }

    return redirect(303, "/");
  }
};