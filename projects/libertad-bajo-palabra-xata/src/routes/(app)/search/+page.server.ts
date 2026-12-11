import { getXataClient } from '$lib/db.js';
import { error, redirect } from '@sveltejs/kit';
import { useAwait } from 'malachite-ui/hooks';
import { isEmpty, isNullish } from 'malachite-ui/predicate';

export async function load(event) {
  const term = event.url.searchParams.get("term");

  if (isNullish(term) || isEmpty(term)) {
    throw redirect(303, "/");
  }

  const client = getXataClient()
  const result = await useAwait(() => {
    return client.db.article.
    search(term, {
      fuzziness: 1,
      target: ["title", "content"],
    })
  })

  if (result.failed) {
    throw error(500, { message: "No ha sido posible buscar articulos con el termino " + term });
  }

  return { articles: result.data.records, count: result.data.totalCount, term }
}