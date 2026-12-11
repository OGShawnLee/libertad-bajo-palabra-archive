export function load(event) {
	return { term: event.url.searchParams.get('term') };
}
