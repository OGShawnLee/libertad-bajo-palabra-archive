import e, { createClient } from "$lib/edgeql-js";

let client: ReturnType<typeof createClient>;

export function getClient() {
  return client ? client : (client = createClient());
}

export default e;