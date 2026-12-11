import type { GEOReach, Topic } from "@interfaces";
import * as v from "valibot";
import { UUIDSchema } from "@schema/core";
import { getKeysOf, purify } from "$lib";

export type FormStep = "start" | "image" | "categories";

export const FormStepEnumeration: Record<FormStep, string> = {
	start: "Inicio",
	image: "Imagen",
	categories: "Categorias"
};

export const TitleSchema = v.pipe(
	v.string("Título debe ser una cadena de texto."),
	v.trim(),
	v.minLength(32, "Título debe tener al menos 32 caracteres."),
	v.maxLength(256, "Título debe tener como máximo 256 caracteres.")
);
export const ContentSchema = v.pipe(
	v.string("Contenido debe ser una cadena de texto."),
	v.trim(),
	v.transform(purify),
	v.minLength(512, "Contenido debe tener al menos 512 caracteres."),
	v.maxLength(8192, "Contenido debe tener como máximo 8192 caracteres.")
);
export const TextSchema = v.pipe(
	v.string("Texto debe ser una cadena de texto."),
	v.trim(),
	v.transform(purify),
	v.minLength(256, "Texto debe tener al menos 256 caracteres."),
	v.maxLength(8192, "Texto debe tener como máximo 8192 caracteres.")
);

export const StepOneSchema = v.object({
	title: TitleSchema,
	text: TextSchema,
	content: v.nullable(ContentSchema)
});

export const ImageSchema = v.pipe(
	v.instance(File, "Imagen debe ser un archivo."),
	v.mimeType(
		["image/jpeg", "image/jpg", "image/png", "image/webp"],
		"Imagen debe ser de tipo JPEG, JPG, PNG o WEBP."
	),
	v.maxSize(4 * 1024 * 1024, "Imagen debe pesar como máximo 4MB.")
);
export const ImageLabelSchema = v.pipe(
	v.string("Descripción de imagen debe ser una cadena de texto."),
	v.trim(),
	v.minLength(6, "Descripción de imagen debe tener al menos 6 caracteres."),
	v.maxLength(256, "Descripción de imagen debe tener como máximo 256 caracteres.")
);
export const ImageSRCSchema = v.pipe(
	v.string("Fuente de imagen debe ser una cadena de texto."),
	v.trim(),
	v.minLength(3, "Fuente de imagen debe tener al menos 3 caracteres."),
	v.maxLength(64, "Fuente de imagen debe tener como máximo 64 caracteres.")
);
export const ImageURLSchema = v.pipe(
	v.string("URL de imagen debe ser una cadena de texto."),
	v.trim(),
	v.minLength(6, "URL de imagen debe tener al menos 6 caracteres."),
	v.maxLength(256, "URL de imagen debe tener como máximo 256 caracteres.")
);
export const ImageKeySchema = v.pipe(
	v.string("Clave de imagen debe ser una cadena de texto."),
	v.trim(),
	v.minLength(6, "Clave de imagen debe tener al menos 6 caracteres."),
	v.maxLength(64, "Clave de imagen debe tener como máximo 64 caracteres.")
);

export const StepTwoSchema = v.object({
	image: v.nullable(ImageSchema),
	"image-label": v.nullish(ImageLabelSchema),
	"image-src": v.nullish(ImageSRCSchema),
	"image-key": v.nullish(ImageKeySchema),
	"image-url": v.nullish(ImageURLSchema)
});

export const GEOReachEnumeration: Record<GEOReach, string> = {
	LOCAL: "Local",
	STATAL: "Estatal",
	NATIONAL: "Nacional",
	INTERNATIONAL: "Internacional"
};

export function isGEOReach(input: unknown): input is GEOReach {
	return typeof input === "string" && input in GEOReachEnumeration;
}

const GEOReachUnion = getKeysOf(GEOReachEnumeration);
export const GEOReachSchema = v.picklist(
	GEOReachUnion,
	"Alcance Geográfico debe ser uno de los valores determinados."
);

export const TopicEnumeration: Record<Topic, string> = {
	SCIENCE: "Ciencia",
	PRESS_RELEASE: "Comunicados",
	CRIME: "Crimen",
	CULTURE: "Cultura",
	SPORTS: "Deportes",
	ECONOMY: "Economía",
	EDUCATION: "Educación",
	ENTERNTAINMENT: "Entretenimiento",
	ENVIRONMENT: "Medio Ambiente",
	POLITICS: "Política",
	HEALTH: "Salud",
	SOCIETY: "Sociedad",
	TECH: "Tecnología",
	OTHER: "Otro"
};

export function isTopic(input: unknown): input is Topic {
	return typeof input === "string" && input in TopicEnumeration;
}

const TopicUnion = getKeysOf(TopicEnumeration);
export const TopicSchema = v.pipe(
	v.array(
		v.custom<Topic>(
			isTopic,
			"Categoría debe ser uno de los valores permitidos."
		),
		"Categorías deben ser una lista de categorias."
	),
	v.check((input) => {
		if (Array.isArray(input)) {
			const unique = new Set(input);
			return unique.size === input.length;
		}
		return false;
	}, "Categorías deben ser únicas."),
	v.transform((input) => {
		// REMOVE "OTHER" IF OTHER TOPICS ARE SELECTED
		if (input.includes("OTHER") && input.length > 1) {
			input = input.filter((topic) => topic !== "OTHER");
		}

		// ORDER ALPHABETICALLY BY LABEL (SPANISH)
		return input.sort((a, b) => TopicEnumeration[a].localeCompare(TopicEnumeration[b]));
	})
);
export const StepThreeSchema = v.object({
	"geographic-reach": v.nullish(GEOReachSchema, "NATIONAL"),
	topics: v.nullish(TopicSchema, ["OTHER"])
});

export const ArticleSchema = v.object({
	id: UUIDSchema,
	title: TitleSchema,
	content: ContentSchema,
	text: TextSchema,
	geographic_reach: GEOReachSchema,
	topics: TopicSchema,
	picture: v.object({
		id: UUIDSchema,
		image_id: UUIDSchema,
		image_label: ImageLabelSchema,
		image_key: ImageKeySchema,
		image_src: ImageSRCSchema,
		image_url: ImageURLSchema
	})
});
export const ArticleUpdateSchema = v.object({
	id: UUIDSchema,
	article: v.object({
		id: UUIDSchema,
		picture: v.object({
			id: UUIDSchema,
			image_id: UUIDSchema
		})
	}),
	title: TitleSchema,
	content: ContentSchema,
	text: TextSchema,
	geographic_reach: GEOReachSchema,
	topics: TopicSchema,
	picture: v.object({
		id: UUIDSchema,
		image_id: UUIDSchema,
		image_label: ImageLabelSchema,
		image_key: ImageKeySchema,
		image_src: ImageSRCSchema,
		image_url: ImageURLSchema
	})
});
