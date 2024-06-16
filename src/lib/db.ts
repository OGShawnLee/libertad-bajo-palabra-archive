import { XataClient } from "$lib/xata"

let instance: XataClient | undefined = undefined;

export function getXataClient() {
  if (instance) return instance;
  instance = new XataClient({
    apiKey: import.meta.env.VITE_XATA_API_KEY,
    branch: import.meta.env.VITE_XATA_BRANCH,
  });
  return instance;
};
