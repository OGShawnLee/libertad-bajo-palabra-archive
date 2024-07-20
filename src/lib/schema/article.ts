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
  ))
});

export type DraftSchemaOutput = v.InferOutput<typeof DraftSchema>;