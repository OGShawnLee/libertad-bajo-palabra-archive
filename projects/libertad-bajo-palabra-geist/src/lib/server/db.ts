import e, { createClient } from "$lib/edgeql-js";

let client: ReturnType<typeof createClient>;

export function getClient(globals?: { current_user_id?: string }) {
	if (globals?.current_user_id) return createClient().withGlobals(globals); 
	return client ? client : (client = createClient());
}

export default e;

export const PictureShape = e.shape(e.Picture, () => ({
	id: true,
	image_url: true,
	image_label: true,
	image_src: true,
}));
export const OpinionShape = e.shape(e.Opinion, () => ({
	id: true,
	title: true,
	created_at: true,
	author: {
		id: true,
		name: true,
		display_name: true,
	},
	column: {
		id: true,
		title: true,
	},
	picture: PictureShape,
}));
export const ArticleShape = e.shape(e.News, () => ({
	id: true,
	number: true,
	title: true,
	created_at: true,
	geographic_reach: true,
	topics: true,
	picture: PictureShape,
}));