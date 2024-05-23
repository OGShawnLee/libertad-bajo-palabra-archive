import { error, fail, redirect } from '@sveltejs/kit';
import { userSchema } from '$lib/valibot'
import { superValidate as useSuperValidate } from 'sveltekit-superforms'
import { valibot } from 'sveltekit-superforms/adapters'

export async function load() {
  return { 
    form: await useSuperValidate(valibot(userSchema))
  };
}

export const actions = {
  async default(event) {
    const result = await useSuperValidate(event, valibot(userSchema));

    if (result.valid == false) {
      return fail(400, { form: result.data });
    }
    
    const { error: err } = await event.locals.db.auth.signUp({
      email: result.data.email,
      password: result.data.password,
      options: {
        data: { name: result.data.name }
      }
    });
    
    if (err) {
      return error(500, { message: err.message });
    }

    return redirect(303, "/auth/sign-in");
  }
};