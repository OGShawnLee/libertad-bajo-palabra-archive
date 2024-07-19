import type { Writable } from "svelte/store";
import { getContext, setContext } from "svelte";
import { writable } from "svelte/store";

export type Result<Data, Error> = { failed: true, error: Error } | { failed: false, data: Data };

export function createGlobalState<State>(
	name: string
) {
	return {
		mount(value: State) {
			const state = writable(value);
			return setContext(name, state);
		},
		getContext() {
			return getContext(name) as Writable<State | null>;
		}
	}
}

export const formatter = new Intl.DateTimeFormat('es-MX', {
	month: 'long',
	day: '2-digit',
	hour: '2-digit',
	minute: '2-digit',
	hour12: true
});

export function isNullish(data: unknown): data is null | undefined {
	return data === null || data === undefined;
}

export function join(base: string, additional: string) {
	return (base + ' ' + additional).trim();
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