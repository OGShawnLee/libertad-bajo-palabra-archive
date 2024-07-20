import * as v from "valibot";
import { sanitize } from "$lib";

export const DraftSchema = v.object({
  title: v.pipe(
    v.string("Título invalido."),
    v.trim(),
    v.maxLength(256, "Título debe tener menos de 256 caracters.")
  ),
  content: v.nullable(v.pipe(
    v.string("Contenido invalido."),
    v.trim(),
    v.maxLength(4096, "Título debe tener menos de 4096 caracters."),
    v.transform(sanitize)
  )),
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
});

export type DraftSchemaOutput = v.InferOutput<typeof DraftSchema>;