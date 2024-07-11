export function load(event) {
  console.log("SEARCHING")
  return { term: event.url.searchParams.get("term") };
}