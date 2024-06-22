import e from "$lib/edgeql-js"
import { useAwait } from "$lib";
import { ArticleSchema } from "$lib/schema"
import { error, fail, redirect } from "@sveltejs/kit";
import { createClient } from "edgedb";
import { superValidate as useSuperValidate } from "sveltekit-superforms"
import { valibot } from "sveltekit-superforms/adapters"

export async function load() {
  return {
    form: await useSuperValidate(valibot(ArticleSchema))
  }
}

export const actions = {
  async default(event) {
    const form = await useSuperValidate(event, valibot(ArticleSchema))

    if (!form.valid) {
      throw fail(400, { form });
    }

    const client = createClient();
    const result = await useAwait(() =>
      e.insert(e.Article, {
        title: form.data.title,
        content: form.data.content
      }).run(client)
    );

    if (result.failed) {
      throw error(500, { message: "No ha sido posible crear articulo" });
    }

    throw redirect(303, "/article/" + result.data.id);
  }
}