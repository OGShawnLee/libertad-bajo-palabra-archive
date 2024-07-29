import { getKeysOf, useCatch } from '$lib';
import type { GEOReach, Topic } from '@interfaces';
import * as v from 'valibot';

type GEOReachSearch = GEOReach | 'ANY';

export const GEOReachSearchEnumeration: Record<GEOReachSearch, string> = {
	ANY: 'Cualquiera',
	LOCAL: 'Local',
	INTERNATIONAL: 'Internacional',
	NATIONAL: 'Nacional',
	STATAL: 'Estatal'
};
const GEOReachSearchUnion = getKeysOf(GEOReachSearchEnumeration);
const GEOReachSearchSchema = v.picklist(
	GEOReachSearchUnion,
	'Alcance Geográfico debe ser uno de los valores determinados.'
);

type TopicSearch = Topic | 'ANY';

export const TopicSearchEnumeration: Record<TopicSearch, string> = {
	ANY: 'Cualquiera',
	SCIENCE: 'Ciencia',
	PRESS_RELEASE: 'Comunicados',
	CRIME: 'Crimen',
	CULTURE: 'Cultura',
	SPORTS: 'Deportes',
	ECONOMY: 'Economía',
	EDUCATION: 'Educación',
	ENTERNTAINMENT: 'Entretenimiento',
	ENVIRONMENT: 'Medio Ambiente',
	POLITICS: 'Política',
	HEALTH: 'Salud',
	SOCIETY: 'Sociedad',
	TECH: 'Tecnología',
	OTHER: 'Otro'
};
const TopicSearchUnion = getKeysOf(TopicSearchEnumeration);
const TopicSearchSchema = v.pipe(
	v.string("Categorías debe ser una cadena de texto"),
	v.transform<string, TopicSearch[]>(raw => {
		const parsed = useCatch(() => JSON.parse(raw));
		
		if (parsed.failed) return ["ANY"];
		return Array.isArray(parsed.data) ? parsed.data : [];
	}),
	v.array(
		v.custom<TopicSearch>(
			(input) => typeof input === 'string' && input in TopicSearchEnumeration,
			'Categoría debe ser uno de los valores permitidos.'
		),
		'Categorías deben ser una lista de categorias.'
	),
	v.check((input) => {
		if (Array.isArray(input)) {
			const unique = new Set(input);
			return unique.size === input.length;
		}

		return false;
	}, 'Las categorías no puede contener duplicados'),
	v.transform((input) => {
		let output = input;

		// WHEN OTHER IS NOT THE ONLY TOPIC, WE REMOVE IT
		if (input.includes('ANY') && input.length > 1) {
			output = input.filter((topic) => topic !== 'ANY');

			console.log("HEY")

		}

		// WHEN OTHER IS NOT THE ONLY TOPIC, WE REMOVE IT
		if (input.includes('OTHER') && input.length > 1) {
			output = input.filter((topic) => topic !== 'OTHER');
		}

		// ORDER ALPHABETICALLY BY LABEL (SPANISH)
		return output.sort((a, b) =>
			TopicSearchEnumeration[a].localeCompare(TopicSearchEnumeration[b])
		);
	})
);

export const SearchSchema = v.object({
	term: v.nullable(v.string()),
	'geographic-reach': v.nullable(GEOReachSearchSchema, "ANY"),
	topics: v.nullable(TopicSearchSchema, "['ANY']")
});
