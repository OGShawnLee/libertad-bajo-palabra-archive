import { instance, maxLength, maxSize, minLength, object, pipe, string, trim } from "valibot"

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
  ),
  image: pipe(
    instance(File, "Imagen debe ser un archivo"),
    // mimeType(["image/jpg, image/jpeg, image/png", "image/webp"], "Imagen debe ser un archivo de imagen"),
    maxSize(1024 * 1024 * 4, "Imagen debe pesar menos de 4MB")
  ),
  "image-description": pipe(
    string(),
    minLength(6, "Descripción debe tener al menos 6 caracteres"),
    maxLength(256, "Descripción debe tener menos de 256 caracteres"),
    trim()
  ),
  "image-src": pipe(
    string(),
    minLength(3, "Descripción debe tener al menos 3 caracteres"),
    maxLength(64, "URL de imagen debe tener menos de 256 caracteres"),
    trim()
  ),
}); 