import { UploadArticleSchemaEditor } from "$lib/schema"
import { superValidate as useSuperValidate, withFiles } from "sveltekit-superforms"
import { valibot } from "sveltekit-superforms/adapters"

export const ssr = false;

export async function load() {
  return {
    form: await useSuperValidate(valibot(UploadArticleSchemaEditor))
  }
}

export const actions = {
  async default(event) {
    const form = await useSuperValidate(event, valibot(UploadArticleSchemaEditor))
    console.log(form);

    return { form: withFiles(form) }
  }
}
