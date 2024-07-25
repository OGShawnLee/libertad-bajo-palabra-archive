import type { InferOutput } from "valibot";
import { maxLength, minLength, object, pipe, string, transform, trim } from "valibot";
import { sanitize } from "$lib"

export const ColumnSchema = object({
  title: pipe(
    string("Título invalido."),
    trim(),
    minLength(4, "Nombre debe tener al menos 4 caracteres."),
    maxLength(32, "Nombre debe tener menos de 32 caracteres.")
  ),
  content: pipe(
    string("Contenido invalido."),
    trim(),
    transform(sanitize),
    minLength(256, "Tipo debe tener al menos 256 caracteres."),
    maxLength(2048, "Tipo debe tener menos de 2048 caracteres.")
  ),
});

export type ColumnSchemaOutput = InferOutput<typeof ColumnSchema>;
