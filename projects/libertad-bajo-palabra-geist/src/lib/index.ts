import type { Writable } from "svelte/store";
import { getContext, setContext } from "svelte";
import { writable } from "svelte/store";
import sanitize from "sanitize-html";

export type Result<Data, Error> = { failed: true; error: Error } | { failed: false; data: Data };

export function c(className: string, conditional: Record<string, boolean | undefined>) {
	return className.concat(
		" ",
		Object.entries(conditional)
			.filter((entry) => entry[1])
			.map(([key]) => key)
			.join(" ").trim()
	);
}

export function createGlobalState<State>(name: string) {
	return {
		mount(value: State) {
			const state = writable(value);
			return setContext(name, state);
		},
		getContext() {
			return getContext(name) as Writable<State | null>;
		}
	};
}

export function f(str: string, ...args: any[]) {
	return str
		.replace(/{(\d+)}/g, (match, number) => {
			return typeof args[number] !== "undefined" ? args[number] : match;
		})
		.trim();
}

export const formatter = new Intl.DateTimeFormat("es-MX", {
	year: "numeric",
	hour12: true,
	hour: "2-digit",
	minute: "2-digit",
	month: "2-digit",
	day: "2-digit"
});

export function getEntriesOf<T extends object>(object: T) {
	return Object.entries(object) as [keyof T, T[keyof T]][];
}

export function getKeysOf<T extends object>(obj: T): (keyof T)[] {
	return Object.keys(obj) as (keyof T)[];
}

export function join(base: string, ...additional: string[]) {
	return [base, ...additional].join(" ").trim();
}

export function isDefined<T>(data: T | null | undefined): data is T {
	return data !== null && data !== undefined;
}

export function isNullish(data: unknown): data is null | undefined {
	return data === null || data === undefined;
}

export function purify(content: string) {
	return sanitize(content, {
		allowedTags: ['blockquote', 'em', 'h2', 'p', 's', 'strong', 'u'],
		allowedClasses: {
			blockquote: ['tip-tap-blockquote'],
			h2: ['tip-tap-heading'],
			p: ['tip-tap-paragraph'],
			strong: ['tip-tap-bold']
		}
	});
}

export async function useAwait<Data, Error>(fn: () => Promise<Data>): Promise<Result<Data, Error>> {
	try {
		return { failed: false, data: await fn() };
	} catch (error) {
		return { failed: true, error: error as Error };
	}
}

export function useCatch<Data, Error>(fn: () => Data): Result<Data, Error> {
	try {
		return { failed: false, data: fn() };
	} catch (error) {
		return { failed: true, error: error as Error };
	}
}
