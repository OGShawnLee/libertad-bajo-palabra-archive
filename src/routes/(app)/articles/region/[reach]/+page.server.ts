import e, { ArticleShape, getClient } from "@db";
import { GEOReachEnumeration, isGEOReach } from "@schema/article"
import { f, useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load(event) {
  const reach = event.params.reach.toUpperCase();
  if (isGEOReach(reach)) {
    const featured = e.select(e.News, (element) => ({
      filter: e.op(element.geographic_reach, "=", e.GEOReach[reach]),
      order_by: {
        expression: element.created_at,
        direction: e.DESC,
      },
      limit: 5,
    }));
    const politics = e.select(e.News, (element) => ({
      filter: e.op(
        e.op(element.id, "not in", featured.id),
        "and",
        e.op(
          e.op(e.contains((element.topics), e.Topic.POLITICS), "=", true),
          "and",
          e.op(element.geographic_reach, "=", e.GEOReach[reach]),
        )
      ),
      order_by: {
        expression: element.created_at,
        direction: e.DESC
      },
      limit: 8
    }));
    const crime = e.select(e.News, (element) => ({
      filter: e.op(
        e.op(
          e.op(element.id, "not in", featured.id),
          "and",
          e.op(element.id, "not in", politics.id)
        ),
        "and",
        e.op(
          e.op(e.contains((element.topics), e.Topic.CRIME), "=", true),
          "and",
          e.op(element.geographic_reach, "=", e.GEOReach[reach]),
        )
      ),
      order_by: {
        expression: element.created_at,
        direction: e.DESC
      },
      limit: 6
    }));
    const rest = e.select(e.News, (element) => ({
      filter: e.op(
        e.op(
          e.op(element.id, "not in", featured.id),
          "and",
          e.op(element.id, "not in", politics.id)
        ),
        "and",
        e.op(
          e.op(element.id, "not in", crime.id),
          "and",
          e.op(element.geographic_reach, "=", e.GEOReach[reach]),
        )
      ),
      order_by: {
        expression: element.created_at,
        direction: e.DESC
      }
    }));

    const label = GEOReachEnumeration[reach];
    const result = await useAwait(() =>
      e.with([featured, politics, crime], e.select({
        reach: e.select(e.str(label)),
        featured: e.select(featured, ArticleShape),
        politics: e.select(politics, ArticleShape),
        crime: e.select(crime, ArticleShape),
        rest: e.select(rest, ArticleShape),
      })).run(getClient())
    );

    if (result.failed) {
      throw error(500, { message: f("No ha sido posible encontrar noticias {0}es.", label) });
    }

    return result.data;
  }

  throw error(400, { message: "Categoría debe ser uno de los valores permitidos." });
}