import e from "$lib/edgeql-js"
import { ArticleSchema } from "$lib/schema"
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
    
    if (form.valid) {
      console.log(form)
      const client = createClient();
      const article = await e.insert(e.Article, {
        title: form.data.title,
        content: form.data.content
      }).run(client) 
      console.log(article)
    }

    return 
  }
}