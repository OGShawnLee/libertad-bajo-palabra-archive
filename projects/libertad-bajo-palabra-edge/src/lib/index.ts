type Result<Data, Error> =
	| {
		failed: true;
		error: Error;
	}
	| {
		failed: false;
		data: Data;
	};

export async function useAwait<Data, Error>(fn: () => Promise<Data>): Promise<Result<Data, Error>> {
	try {
		const data = await fn();
		return { failed: false, data };
	} catch (error) {
		return { failed: true, error: error as Error };
	}
}

export const formatter = new Intl.DateTimeFormat("es-MX", {
	dateStyle: "full",
	timeZone: "America/Mexico_City"
});

export function isNullish(value: any): value is null | undefined {
	return value === null || value === undefined;
}

export const randomNames = [
	"meryl",
	"silver",
	"solid",
	"organic",
	"big",
	"psycho",
	"revolver",
	"sniper",
	"vulcan",
	"liquid",
	"gray",
	"decoy",
	"hal",
	"naomi",
	"frank",
	"hal",
	"mei",
	"xcaret"
];
export const randomLastNames = [
	"silverburgh",
	"cake",
	"snake",
	"goldfish",
	"boss",
	"mantis",
	"ocelot",
	"wolf",
	"raven",
	"snake",
	"fox",
	"octopus",
	"emmerich",
	"hunter",
	"jaeger",
	"emmerich",
	"ling",
	"demonic"
];
