import auth from "@auth";
import e, { getClient } from "@db";
import { StepOneSchema } from "@schema/opinion";
import { fail, redirect } from "@sveltejs/kit";
import { superValidate } from "sveltekit-superforms";
import { valibot } from "sveltekit-superforms/adapters";
import { f, isNullish, useAwait } from "$lib";

export async function load(event) {
  const { draft } = await event.parent();

  if (draft) {
    return { form: await superValidate(draft, valibot(StepOneSchema)) }
  }

  return {
    form: await superValidate(valibot(StepOneSchema))
  };
}

export const actions = {
  async default(event) {
    const form = await superValidate(event, valibot(StepOneSchema));

    if (form.valid === false) {
      return fail(400, { form });
    }

    const currentUser = await auth.getcurrentUser(event.cookies);

    if (isNullish(event.params.id)) {
      const draft = await useAwait(() =>
        e.insert(e.Draft, {
          author: e.select(e.User, () => ({ filter_single: { id: currentUser.id } })),
          column: e.select(e.Column, () => ({ filter_single: { id: form.data["column-id"] } })),
          title: form.data.title,
          content: form.data.content,
          text: form.data.text
        }).run(getClient())
      );

      if (draft.failed) {
        return fail(500, { form });
      }

      throw redirect(303, f("/dashboard/editor/{0}/opinion/image", draft.data.id));
    }

    const id = event.params.id;
    const updated = await useAwait(() =>
      e.update(e.Draft, (draft) => ({
        set: { 
          column: e.select(e.Column, () => ({ filter_single: { id: form.data["column-id"] } })), 
          title: form.data.title, 
          content: form.data.content, 
          text: form.data.text,
        },
        filter_single: e.op(
          e.op(draft.id, "=", e.uuid(id)),
          "and",
          e.op(draft.author.id, "=", e.uuid(currentUser.id))
        )
      })).run(getClient())
    );

    if (updated.failed) {
      return fail(500, { form });
    }
  }
};