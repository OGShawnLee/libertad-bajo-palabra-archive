import type { DraftSchemaOutput } from "$lib/schema/article";
import auth from '$lib/server/auth';
import e, { createClient } from "$lib/edgeql-js"
import { DraftSchema } from "$lib/schema/article";
import { f, isNullish, useAwait } from '$lib';
import { fail, superValidate, withFiles } from 'sveltekit-superforms';
import { valibot } from 'sveltekit-superforms/adapters';
import { error, redirect } from '@sveltejs/kit';
import { uploadFile, uploadthing } from "$lib/server/uploadthing";

export const ssr = false;

export async function load(event) {
  if (isNullish(event.params.id)) {
    return { form: await superValidate(valibot(DraftSchema)) }
  }

  const currentUser = auth.getAuthToken(event.cookies);
  const res = await findDraftWithOwnerCheck(event.params.id, currentUser.id);

  if (res.failed) {
    throw error(500, { message: "No ha sido posible encontrar borrador." })
  }

  if (res.data.not_found) {
    throw error(404, { message: "El borrador solicitado no existe." })
  }

  if (res.data.is_not_owner) {
    throw error(403, { message: "No tienes permisos para editar este borrador." })
  }

  return {
    form: await superValidate(
      res.data.draft as { title: string, content: string | null },
      valibot(DraftSchema)
    )
  }
}

export const actions = {
  async default(event) {
    const currentUser = auth.getAuthToken(event.cookies);
    const form = await superValidate(event, valibot(DraftSchema));

    if (!form.valid) {
      return fail(400, { form: withFiles(form) });
    }

    if (isNullish(event.params.id)) {
      const res = await createDraft(form.data, currentUser.id);
      if (res.failed) return fail(500, { form: withFiles(form) });
      throw redirect(303, f("/dashboard/{0}/editor", res.data.id));
    }

    const res = await findDraftWithOwnerCheck(event.params.id, currentUser.id);

    if (res.failed) {
      return fail(500, { form: withFiles(form) });
    }

    if (res.data.not_found) {
      return fail(404, { form: withFiles(form) });
    }

    if (res.data.is_not_owner) {
      throw error(403, { message: "No tienes permisos para editar este borrador." });
    }

    const updated = await updateDraft(form.data, event.params.id);
    if (updated.failed) return fail(500, { form: withFiles(form) });
  }
}

function findDraftWithOwnerCheck(draft_id: string, current_user_id: string) {
  return useAwait(async () => {
    const client = createClient();
    const draft = e.select(e.Draft, () => ({ filter_single: { id: draft_id } }))
    return e.with([draft], e.select({
      draft: e.select({
        title: draft.title,
        content: draft.content,
        "image-key": draft.image_key,
        "image-url": draft.image_url,
        "image-label": draft.image_label,
        "image-src": draft.image_src,
        "geographic-reach": draft.geographic_reach,
        topics: draft.topics
      }),
      not_found: e.op("not", e.op("exists", draft)),
      is_not_owner: e.op("not", e.op(draft.author.id, '=', e.uuid(current_user_id)))
    })).run(client);
  })
}

function createDraft(data: DraftSchemaOutput, author_id: string) {
  const client = createClient();
  return useAwait(async () => {
    if (data.image) {
      const res = await uploadFile(data.image);
      if (res.error) throw res.error;
      data["image-key"] = res.data.key;
      data["image-url"] = res.data.url;
    }

    const res = await useAwait(() => e.insert(e.Draft, {
      author: e.select(e.User, () => ({ filter_single: { id: author_id } })),
      title: data.title,
      content: data.content,
      image_url: data["image-url"],
      image_key: data["image-key"],
      image_label: data["image-label"],
      image_src: data["image-src"],
      geographic_reach: data["geographic-reach"],
      topics: data.topics
    }).run(client))

    if (res.failed) {
      if (data.image && data["image-key"]) {
        await uploadthing.deleteFiles(data["image-key"]);
      }
      throw res.error;
    }

    data.image = null;
    return res.data;
  });
}

function updateDraft(data: DraftSchemaOutput, id: string) {
  const client = createClient();
  return useAwait(async () => {
    if (data.image) {
      const res = await uploadFile(data.image);
      if (res.error) throw res.error;

      if (data["image-key"]) {
        // DELETE OLD IMAGE
        uploadthing.deleteFiles(data["image-key"]);
      }

      data["image-key"] = res.data.key;
      data["image-url"] = res.data.url;
    }

    const res = await useAwait(() => e.update(e.Draft, () => ({
      set: {
        title: data.title,
        content: data.content,
        image_url: data["image-url"],
        image_src: data["image-src"],
        image_label: data["image-label"],
        image_key: data["image-key"],
        geographic_reach: data["geographic-reach"],
        topics: data.topics
      },
      filter_single: { id }
    })).run(client));

    if (res.failed) {
      if (data.image && data["image-key"]) {
        uploadthing.deleteFiles(data["image-key"]);
      }
      throw res.error;
    }

    data.image = null;
    return res.data;
  });
}