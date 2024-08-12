import { parse, stringify } from "devalue";
import { useAwait } from "$lib";
import { text } from "@sveltejs/kit";

interface Endpoints {
  "/api/articles": {
    params: { offset: number } | { index: number },
    data: Paginated<CardArticle>
  }
};

export function useAPI<Endpoint extends keyof Endpoints>(
  endpoint: Endpoint,
  params: Endpoints[Endpoint]["params"]
) {
  switch (endpoint) {
    case "/api/articles":
      return useAwait(async () => {
        if ("index" in params) {
          const response = await fetch("/api/articles?index=" + params.index);
          const text = await response.text();
          return parse(text) as Endpoints["/api/articles"]["data"];
        }

        if ("offset" in params) {
          const response = await fetch("/api/articles?offset=" + params.offset);
          const text = await response.text();
          return parse(text) as Endpoints["/api/articles"]["data"];
        }

        throw new Error("Invalid params: " + JSON.stringify(params));
      })
    default:
      throw new Error("Invalid endpoint: " + endpoint);
  }
}

export function sendAPIData<Endpoint extends keyof Endpoints>(
  data: Endpoints[Endpoint]["data"]
) {
  return text(stringify(data), { status: 200 });
}