import type { InferOutput } from "valibot";
import { maxLength, minLength, object, pipe, string, transform, trim } from "valibot";
import { sanitize } from "$lib"

export const ColumnSchema = object({
  title: pipe(
    string("Título invalido."),
    trim(),
    minLength(4, "Título debe tener al menos 4 caracteres."),
    maxLength(32, "Título debe tener menos de 32 caracteres.")
  ),
  content: pipe(
    string("Descripción invalida."),
    trim(),
    transform(sanitize),
    minLength(256, "Descripción debe tener al menos 256 caracteres."),
    maxLength(2048, "Descripción debe tener menos de 2048 caracteres.")
  ),
});

export type ColumnSchemaOutput = InferOutput<typeof ColumnSchema>;
