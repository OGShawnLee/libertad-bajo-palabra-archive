import type { GEOReach } from "$lib/interfaces";
import * as v from "valibot";
import { getKeysOf, sanitize } from "$lib";

export const GEOReachLabel: Record<GEOReach, string> = {
  INTERNATIONAL: "Internacional",
  NATIONAL: "Nacional",
  STATAL: "Estatal",
  LOCAL: "Local",
};
const GEOReachUnion = getKeysOf(GEOReachLabel);
const GEOReachSchema = v.picklist(GEOReachUnion, "Alcance geográfico invalido.");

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
});

export type DraftSchemaOutput = v.InferOutput<typeof DraftSchema>;