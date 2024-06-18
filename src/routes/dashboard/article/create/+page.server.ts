import e from '$lib/edgeql-js'
import { ArticleSchema } from "$lib/schema"
import { createClient } from 'edgedb';
import { error, fail, redirect } from "@sveltejs/kit"
import { superValidate as useSuperValidate } from "sveltekit-superforms"
import { valibot } from "sveltekit-superforms/adapters"
import { useAwait } from '$lib';

export async function load() {
  return {
    form: await useSuperValidate(valibot(ArticleSchema)),
  }
}

export const actions = {
  async publish(event) {
    const validation = await useSuperValidate(event, valibot(ArticleSchema));

    if (validation.valid == false) {
      return fail(400, { form: validation.data });
    }

    const client = createClient();
    const result = await useAwait(() => {
      return e.insert(e.Article, {
        title: validation.data.title,
        content: validation.data.content,
      }).run(client);
    });

    if (result.failed) {
      throw error(500, { message: "No ha sido posible crear noticia. Intente más tarde." });
    }

    throw redirect(303, "/article/" + result.data.id);
  },
  async draft(event) {
    const validation = await useSuperValidate(event, valibot(ArticleSchema));

    if (validation.valid == false) {
      return fail(400, { form: validation.data });
    }

    const client = createClient();
    const result = await useAwait(() => {
      return e.insert(e.Draft, {
        title: validation.data.title,
        content: validation.data.content,
      }).run(client);
    });

    if (result.failed) {
      throw error(500, { message: "No ha sido posible crear noticia. Intente más tarde." });
    }

    throw redirect(303, "/dashboard/drafts");
  },
}
