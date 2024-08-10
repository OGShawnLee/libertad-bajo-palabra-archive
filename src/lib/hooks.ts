import { parse, stringify } from "devalue";
import { useAwait } from "$lib";
import { text } from "@sveltejs/kit";

interface Endpoints {
  "/api/articles": {
    params: { offset: number },
    data: Paginated<CardArticle>
  }
};

export function useAPI<Endpoint extends keyof Endpoints>(
  endpoint: Endpoint,
  params: Endpoints[Endpoint]["params"]
) {
  switch (endpoint) {
    case "/api/articles":
      const { offset } = params;
      return useAwait(async () => {
        const response = await fetch("/api/articles?offset=" + offset);
        const text = await response.text();
        return parse(text) as Endpoints["/api/articles"]["data"];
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