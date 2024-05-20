import db from '$lib/db';
import { fail, redirect } from '@sveltejs/kit';
import { newsSchema } from '$lib/valibot'
import { superValidate as useSuperValidate } from 'sveltekit-superforms'
import { valibot } from 'sveltekit-superforms/adapters'

export async function load() {
  return { 
    form: await useSuperValidate(valibot(newsSchema))
  };
}

export const actions = {
  async default(event) {
    const result = await useSuperValidate(event, valibot(newsSchema));
    
    if (result.valid == false) {
      return fail(400, { form: result.data });
    }

    const { data, error } = await db.from("news").insert([{ 
      content: result.data.content, 
      title: result.data.title,
    }]).select("id").single();

    if (error) {
      return {
        status: 500,
        body: { error: error.message }
      };
    } 
    
    return redirect(303, "/news/" + data.id );
  }
};