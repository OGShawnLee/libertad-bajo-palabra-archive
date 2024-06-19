import e from '$lib/edgeql-js'
import uploadthing from "$lib/server/uploadthing";
import { ArticleSchema } from "$lib/schema"
import { createClient } from 'edgedb';
import { error, fail, redirect } from "@sveltejs/kit"
import { superValidate as useSuperValidate, withFiles } from "sveltekit-superforms"
import { valibot } from "sveltekit-superforms/adapters"
import { randomLastNames, randomNames , useAwait } from '$lib';

export async function load() {
  return {
    form: await useSuperValidate(valibot(ArticleSchema)),
  }
}

function generateRandomFileName(type: string): string {
  const date = new Date();
  const timestamp = date.getTime();
  const randomNumber = Math.floor(Math.random() * 100);
  const randomName = randomNames[randomNumber % randomNames.length];
  const randomLastName = randomLastNames[randomNumber % randomLastNames.length];
  return randomName + "-" + randomLastName + "-" + timestamp + "." + type.split("/")[1];
}

function prepareFile(file: File) {
  return new File([file], generateRandomFileName(file.type), {
    type: file.type
  });
}

function uploadFile(file: File) {
  return uploadthing.uploadFiles(prepareFile(file));
}

export const actions = {
  async publish(event) {
    const validation = await useSuperValidate(event, valibot(ArticleSchema));

    if (validation.valid == false) {
      return fail(400, withFiles(validation));
    }

    const upload = await uploadFile(validation.data.image);
    if (upload.error) {
      return fail(400, withFiles(validation.data))
    }

    const client = createClient();
    const result = await useAwait(() => {
      return e.insert(e.Article, {
        title: validation.data.title,
        content: validation.data.content,
        image_url: upload.data.url,
        image_description: validation.data['image-description'],
        image_source: validation.data['image-src'],
      }).run(client);
    });

    if (result.failed) {
      uploadthing.deleteFiles(upload.data.url);
      throw error(500, { message: "No ha sido posible crear noticia. Intente más tarde." });
    }

    throw redirect(303, "/article/" + result.data.id);
  },
  async draft(event) {
    const validation = await useSuperValidate(event, valibot(ArticleSchema));

    if (validation.valid == false) {
      return fail(400, withFiles(validation));
    }

    const upload = await uploadFile(validation.data.image);
    if (upload.error) {
      return fail(400, withFiles(validation.data))
    }

    const client = createClient();
    const result = await useAwait(() => {
      return e.insert(e.Draft, {
        title: validation.data.title,
        content: validation.data.content,
        image_url: upload.data.url,
        image_description: validation.data['image-description'],
        image_source: validation.data['image-src'],
      }).run(client);
    });

    if (result.failed) {
      uploadthing.deleteFiles(upload.data.url);
      throw error(500, { message: "No ha sido posible crear noticia. Intente más tarde." });
    }

    if (result.failed) {
      throw error(500, { message: "No ha sido posible crear noticia. Intente más tarde." });
    }

    throw redirect(303, "/dashboard/drafts");
  },
}
