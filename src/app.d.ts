// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
import type { Icon } from "lucide-svelte";
import type { ComponentType } from "svelte";
import type { Article, Picture } from "@interfaces";

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	type UIArticle = Pick<News, "id" | "title" | "geographic_reach" | "topics" | "created_at"> & { picture: UIPicture };
	type UIPicture = Pick<Picture, "image_label" | "image_src" | "image_url">
	type IconProp = ComponentType<Icon>;
	type Nullish<T> = T | null | undefined;
}

export {};
