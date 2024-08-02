import { object, pipe, string, trim, minLength, maxLength, transform } from "valibot";
import { purify } from "$lib";

const TitleSchema = pipe(
  string("Título debe ser una cadena de texto."),
  trim(),
  minLength(4, "Título debe tener al menos 4 caracteres."),
  maxLength(32, "Título debe tener como máximo 32 caracteres.")
);
const ContentSchema = pipe(
  string("Descripción debe ser una cadena de texto."),
  trim(),
  transform(purify),
  minLength(256, "Descripción debe tener al menos 256 caracteres."),
  maxLength(2048, "Descripción debe tener como máximo 2048 caracteres.")
);

export const ColumnSchema = object({
  title: TitleSchema,
  content: ContentSchema
});