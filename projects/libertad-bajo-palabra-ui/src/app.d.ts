// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
import type { AuthToken } from '$lib/schema';

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			auth: AuthToken | null;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
