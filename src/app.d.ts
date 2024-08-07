// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
import type { Icon } from "lucide-svelte";
import type { ComponentType } from "svelte";
import type { Article, Picture, Opinion, User } from "@interfaces";

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	type NonNullableValues<T extends object> = {
		[K in keyof T]: NonNullable<T[K]>
	}
	
	type UIPicture = Pick<Picture, "image_label" | "image_src" | "image_url">

	interface UIArticle extends Pick<News, "id" | "title" | "geographic_reach" | "topics" | "created_at"> {
		picture: UIPicture;
	}
	
	interface UIOpinion extends Pick<Opinion, "id" | "title" | "column" | "created_at"> {
		picture: UIPicture,
		author: Pick<User, "display_name" | "name">
	}
		
	type IconProp = ComponentType<Icon>;
	type Nullish<T> = T | null | undefined;
}

export { };
