import { maxLength, minLength, pipe, strictObject, string, transform, trim } from "valibot";

function normaliseNewlines() {
  return transform<string, string>((value) => {
    return value.replace(/\r\n/g, "\n")
  });
}

export const ArticleSchema = strictObject({
  title: pipe(
    string(),
    minLength(16, "Titulo debe de tener al menos 16 caracteres."),
    maxLength(256, "Titulo debe de tener menos de 256 caracteres."),
    trim(),
    normaliseNewlines(),
  ),
  content: pipe(
    string(),
    minLength(256, "Contenido debe de tener al menos 256 caracteres."),
    maxLength(4096, "Contenido debe de tener menos de 4096 caracteres."),
    trim(),
    normaliseNewlines(),
  ),
});