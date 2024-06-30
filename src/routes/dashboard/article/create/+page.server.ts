import e from "$lib/edgeql-js"
import { useAwait } from "$lib";
import { UploadArticleSchema } from "$lib/schema"
import { error, redirect } from "@sveltejs/kit";
import { createClient } from "edgedb";
import { fail, superValidate as useSuperValidate } from "sveltekit-superforms"
import { valibot } from "sveltekit-superforms/adapters"
import { uploadFile, uploadthing } from "$lib/server/uploadthing.js";

export async function load() {
  return {
    form: await useSuperValidate(valibot(UploadArticleSchema))
  }
}

export const actions = {
  async default(event) {
    const form = await useSuperValidate(event, valibot(UploadArticleSchema))

    if (form.valid === false) {
      return fail(400, form);
    }

    const upload = await uploadFile(form.data.image);
    if (upload.error) {
      return fail(400, form);
    }

    const client = createClient();
		const result = await useAwait(() => {
			return e
				.insert(e.Article, {
					title: form.data.title,
					content: form.data.content,
          image_key: upload.data.key,
					image_url: upload.data.url,
					image_description: form.data["image-description"],
					image_src: form.data["image-src"],
          geographic_reach: form.data["geographic-reach"],
          topics: form.data.topics
				})
				.run(client);
		});

		if (result.failed) {
			uploadthing.deleteFiles(upload.data.url);
			throw error(500, { message: "No ha sido posible crear noticia. Intente más tarde." });
		}

    throw redirect(303, "/article/" + result.data.id);
  }
}