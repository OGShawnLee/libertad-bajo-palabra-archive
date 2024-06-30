import e from "$lib/edgeql-js"
import { useAwait } from "$lib";
import { error, redirect } from "@sveltejs/kit";
import { createClient } from "edgedb";
import { fail, withFiles, superValidate as useSuperValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { ArticleSchema, UpdateArticleSchema } from "$lib/schema";
import { uploadFile, uploadthing } from "$lib/server/uploadthing";

export async function load(event) {
  const client = createClient();
  const result = await useAwait(() =>
    e.select(e.Article, (article) => ({
      id: true,
      title: true,
      content: true,
      created_at: true,
      "image-key": article.image_key,
      "image-url": article.image_url,
      "image-description": article.image_description,
      "image-src": article.image_src,
      "geographic-reach": article.geographic_reach,
      topics: article.topics,
      filter_single: {
        id: event.params.id
      }
    })).run(client)
  );

  if (result.failed) {
    throw error(500, { message: "No ha sido posible cargar la noticia, intente más tarde." });
  }

  if (result.data) {
    return {
      form: await useSuperValidate(result.data, valibot(ArticleSchema))
    }
  }

  throw error(404, { message: "La noticia no existe." });
}

export const actions = {
  async default(event) {
    const form = await useSuperValidate(event, valibot(UpdateArticleSchema));

    if (form.valid === false) {
      return fail(400, form);
    }

    let imageURL = form.data["image-url"];
    let imageKey = form.data["image-key"];
    if (form.data.image) {
      // UPLOAD NEW IMAGE
      const upload = await uploadFile(form.data.image);

      if (upload.error) {
        return fail(400, withFiles(form));
      }

      // DELETE OLD IMAGE
      uploadthing.deleteFiles(imageKey);

      imageURL = upload.data.url;
      imageKey = upload.data.key;
    }

    const client = createClient();
    const result = await useAwait(() => {
      return e.update(e.Article, () => ({
        set: {
          title: form.data.title,
          content: form.data.content,
          image_description: form.data["image-description"],
          image_src: form.data["image-src"],
          image_key: imageKey,
          image_url: imageURL,
          geographic_reach: form.data["geographic-reach"],
          topics: form.data.topics
        },
        filter_single: {
          id: event.params.id
        }
      })).run(client);
    });

    if (result.failed) {
      if (form.data.image) uploadthing.deleteFiles(imageKey);
      throw error(500, { message: "No ha sido posible actualizar noticia. Intente más tarde." });
    }

    throw redirect(303, "/article/" + event.params.id);
  }
}