import type { GEOReach, Topic } from "$lib/interfaces";
import * as v from "valibot";
import { getKeysOf, sanitize } from "$lib";

export const GEOReachEnumeration: Record<GEOReach, string> = {
  INTERNATIONAL: "Internacional",
  NATIONAL: "Nacional",
  STATAL: "Estatal",
  LOCAL: "Local",
};
const GEOReachUnion = getKeysOf(GEOReachEnumeration);
const GEOReachSchema = v.picklist(GEOReachUnion, "Alcance geográfico invalido.");

export const TopicEnumeration: Record<Topic, string> = {
  CRIME: "Crimen",
  CULTURE: "Cultura",
  ECONOMY: "Economía",
  EDUCATION: "Educación",
  ENTERNTAINMENT: "Entretenimiento",
  ENVIRONMENT: "Medio Ambiente",
  HEALTH: "Salud",
  OTHER: "Otro",
  POLITICS: "Política",
  PRESS_RELEASE: "Comunicados",
  SOCIETY: "Sociedad",
  SCIENCE: "Ciencia",
  SPORTS: "Deportes",
  TECH: "Tecnología",
};
const TopicSchema = v.pipe(
  v.array(
    v.custom<Topic>(
      (input) => typeof input === "string" && input in TopicEnumeration,
      "Categoría debe ser uno de los valores permitidos."
    ),
    "Categorías deben ser una lista de categorias."
  ),
  v.check((input) => {
    if (Array.isArray(input)) {
      const unique = new Set(input);
      return unique.size === input.length
    }

    return false;
  }, "Las categoriías no puede contener duplicados"),
  v.transform((input) => {
    let output = input;

    // WHEN OTHER IS NOT THE ONLY TOPIC, WE REMOVE IT
    if (input.includes("OTHER") && input.length > 1) {
      output = input.filter((topic) => topic !== "OTHER");
    }

    if (input.length > 3) {
      output = input.slice(0, 3);
    }

    // ORDER ALPHABETICALLY BY LABEL (SPANISH)
    return output.sort((a, b) => TopicEnumeration[a].localeCompare(TopicEnumeration[b]));
  }),
  v.minLength(1, "Debe seleccionar al menos una categoría"),
  v.maxLength(3, "No puede seleccionar más de 3 categorías"),
);


const ImageSchema = v.pipe(
  v.instance(File, "Imagen debe ser un archivo."),
  v.mimeType(["image/jpeg", "image/jpg", "image/png", "image/webp"], "Imagen debe ser un archivo de imagen."),
  v.maxSize(4 * 1024 * 1024, "Imagen debe pesar menos de 4MB.")
);

export const DraftSchema = v.object({
  title: v.pipe(
    v.string("Título invalido."),
    v.trim(),
    v.minLength(32, "Título debe tener al menos 32 caracteres."),
    v.maxLength(256, "Título debe tener menos de 256 caracters.")
  ),
  content: v.nullable(v.pipe(
    v.string("Contenido invalido."),
    v.trim(),
    v.maxLength(4096, "Título debe tener menos de 4096 caracters."),
    v.transform(sanitize)
  )),
  image: v.nullable(ImageSchema),
  "image-url": v.nullable(
    v.pipe(
      v.string("URL de imagen debe de ser una string"),
      v.trim(),
    )
  ),
  "image-key": v.nullable(
    v.pipe(
      v.string("Clave de image debe ser una string"),
      v.trim(),
    )
  ),
  "image-label": v.nullable(
    v.pipe(
      v.string("Descripción de imagen invalida."),
      v.trim(),
      v.minLength(6, "Descripción de imagen debe tener al menos 6 caracteres."),
      v.maxLength(256, "Descrición debe tener menos de 256 caracteres.")
    ),
  ),
  "image-src": v.nullable(
    v.pipe(
      v.string("Fuente invalida."),
      v.trim(),
      v.minLength(3, "Fuente debe tener al menos 3 caracteres."),
      v.maxLength(64, "Fuente debe tener menos de 64 caracteres.")
    )),
  "geographic-reach": v.nullable(GEOReachSchema, "NATIONAL"),
  "topics": TopicSchema,
});

export type DraftSchemaOutput = v.InferOutput<typeof DraftSchema>;