import e, { ArticleShape, OpinionShape, getClient } from "@db";
import { useAwait } from "$lib";
import { error } from "@sveltejs/kit";

export async function load() {
  const feed = await useAwait(() => {
    const featured = e.select(e.News, (article) => ({
      order_by: {
        expression: article.created_at,
        direction: e.DESC
      },
      limit: 5,
    }));
    const politics = e.select(e.News, (article) => ({
      filter: e.op(
        e.op(article.id, "not in", featured.id),
        "and",
        e.op(e.contains(article.topics, e.Topic.POLITICS), "=", true)
      ),
      order_by: {
        expression: article.created_at,
        direction: e.DESC
      },
      limit: 6,
    }));
    const opinions = e.select(e.Opinion, (opinion) => ({
      order_by: {
        expression: opinion.created_at,
        direction: e.DESC
      },
      limit: 5
    }));
    const crimeInternational = e.select(e.News, (article) => ({
      filter: e.op(
        e.op(article.id, "not in", featured.id),
        "and",
        e.op(
          e.op(article.id, "not in", politics.id),
          "and",
          e.op(
            e.contains(article.topics, e.Topic.CRIME),
            "and",
            e.op(article.geographic_reach, "=", e.GEOReach["INTERNATIONAL"])
          )
        )
      ),
      order_by: {
        expression: article.created_at,
        direction: e.DESC
      },
      limit: 5
    }));
    const crimeNational = e.select(e.News, (article) => ({
      filter: e.op(
        e.op(article.id, "not in", featured.id),
        "and",
        e.op(
          e.op(article.id, "not in", politics.id),
          "and",
          e.op(
            e.contains(article.topics, e.Topic.CRIME),
            "and",
            e.op(article.geographic_reach, "=", e.GEOReach["NATIONAL"])
          )
        )
      ),
      order_by: {
        expression: article.created_at,
        direction: e.DESC
      },
      limit: 5
    }));
    const crimeStatal = e.select(e.News, (article) => ({
      filter: e.op(
        e.op(article.id, "not in", featured.id),
        "and",
        e.op(
          e.op(article.id, "not in", politics.id),
          "and",
          e.op(
            e.contains(article.topics, e.Topic.CRIME),
            "and",
            e.op(article.geographic_reach, "=", e.GEOReach["STATAL"])
          )
        )
      ),
      order_by: {
        expression: article.created_at,
        direction: e.DESC
      },
      limit: 5
    }));
    const crimeLocal = e.select(e.News, (article) => ({
      filter: e.op(
        e.op(article.id, "not in", featured.id),
        "and",
        e.op(
          e.op(article.id, "not in", politics.id),
          "and",
          e.op(
            e.contains(article.topics, e.Topic.CRIME),
            "and",
            e.op(article.geographic_reach, "=", e.GEOReach["LOCAL"])
          )
        )
      ),
      order_by: {
        expression: article.created_at,
        direction: e.DESC
      },
      limit: 5
    }));
    return e.with([featured, politics], e.select({
      featured: e.select(featured, ArticleShape),
      politics: e.select(politics, ArticleShape),
      opinions: e.select(opinions, OpinionShape),
      crime: e.select({
        international: e.select(crimeInternational, ArticleShape),
        national: e.select(crimeNational, ArticleShape),
        statal: e.select(crimeStatal, ArticleShape),
        local: e.select(crimeLocal, ArticleShape),
      }),
    })).run(getClient());
  });

  if (feed.failed) {
    throw error(500, { message: "No ha sido posible encontrar los artículos destacados." });
  }

  return feed.data;
}