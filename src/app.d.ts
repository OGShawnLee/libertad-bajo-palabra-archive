// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
import type { Icon } from "lucide-svelte";
import type { ComponentType } from "svelte";
import type { Article, ArticlePicture, Bookmark, Column, Opinion } from "@interfaces";
import type { AuthToken } from "@schema/user";

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			auth: AuthToken | null;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	interface CardArticle
		extends Pick<
			News,
			"id" | "created_at" | "geographic_reach" | "number" | "picture" | "title" | "topics"
		> {
		picture: CardPicture;
	}

	interface CardBookmark extends Pick<Bookmark, "id" | "created_at" | "article"> {
		article: CardArticle & CardOpinion;
	}

	interface CardOpinion extends Pick<Opinion, "id" | "author" | "created_at" | "picture" | "title"> {
		author: CardUser;
		column: CardColumn;
		picture: CardPicture;
	}

	type CardColumn = Pick<Column, "id" | "title">;

	type CardPicture = Pick<ArticlePicture, "image_label" | "image_src" | "image_url">;

	type CardUser = Pick<User, "name" | "display_name">;
	
	type NonNullableValues<T extends object> = {
		[K in keyof T]: NonNullable<T[K]>;
	};

	type IconProp = ComponentType<Icon>;
	type Nullish<T> = T | null | undefined;

	interface Paginated<T> {
		data: T[];
		complete: boolean;
	}
}

export { };
