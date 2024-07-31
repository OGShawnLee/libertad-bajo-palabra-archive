// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
import type { Icon } from "lucide-svelte";
import type { ComponentType } from "svelte";

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	type IconProp = ComponentType<Icon>;
	type Nullish<T> = T | null | undefined;
}

export {};
