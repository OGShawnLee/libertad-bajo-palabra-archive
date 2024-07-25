import type { Client } from "edgedb";
import e, { createClient } from "$lib/edgeql-js";

let client: Client | undefined;

export { type Client };

export default e;

export function getClient() {
  if (client) return client;
  client = createClient();
  return client;
}