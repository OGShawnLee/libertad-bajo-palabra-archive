import { maxLength, minLength, object, pipe, string, trim } from "valibot"

export const ArticleSchema = object({
  title: pipe(
    string(),
    minLength(16, "Titulo debe tener al menos 16 caracteres"),
    maxLength(256, "Titulo debe tener menos de 128 caracteres"),
    trim()
  ),
  content: pipe(
    string(),
    minLength(256, "Contenido debe tener al menos 256 caracteres"),
    maxLength(4096, "Contenido debe tener menos de 4096 caracteres"),
    trim()
  )
}); 