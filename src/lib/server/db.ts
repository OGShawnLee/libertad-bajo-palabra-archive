import e, { createClient } from "$lib/edgeql-js";

let client: ReturnType<typeof createClient>;

export function getClient() {
	return client ? client : (client = createClient());
}

export default e;

export const ArticleShape = e.shape(e.News, () => ({
	id: true,
	title: true,
	created_at: true,
	geographic_reach: true,
	topics: true,
	picture: { id: true, image_label: true, image_src: true, image_url: true },
}));