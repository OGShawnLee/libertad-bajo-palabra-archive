import { instance, maxLength, maxSize, mimeType, minLength, optional, pipe, strictObject, string, transform, trim } from "valibot";

function normaliseNewlines() {
  return transform<string, string>((value) => {
    return value.replace(/\r\n/g, "\n")
  });
}

const TitleSchema = pipe(
  string(),
  minLength(16, "Titulo debe de tener al menos 16 caracteres."),
  maxLength(256, "Titulo debe de tener menos de 256 caracteres."),
  trim(),
  normaliseNewlines(),
);
const ContentSchema = pipe(
  string(),
  minLength(256, "Contenido debe de tener al menos 256 caracteres."),
  maxLength(4096, "Contenido debe de tener menos de 4096 caracteres."),
  trim(),
  normaliseNewlines(),
);
export const ImageSchema = pipe(
  instance(File, "Imagen debe de ser un archivo."),
  mimeType(["image/jpeg", "image/jpg", "image/png"], "Imagen debe de ser JPEG, JPG o PNG."),
  maxSize(1024 * 1024 * 4, "Imagen debe de pesar menos de 4MB."),
);
const ImageSourceSchema = pipe(
  string(),
  minLength(3, "Fuente de imagen debe tener al menos 3 caracteres."),
  maxLength(64, "Fuente de imagen debe tener menos de 64 caracteres."),
  trim(),
);
const ImageDescriptionSchema = pipe(
  string(),
  minLength(6, "Descripción debe tener al menos 6 caracteres."),
  maxLength(256, "Descripción debe tener menos de 256 caracteres."),
  trim(),
);

export const ArticleSchema = strictObject({
  title: TitleSchema,
  content: ContentSchema,
  image: ImageSchema,
  "image-src": ImageSourceSchema,
  "image-description": ImageDescriptionSchema,
});

export const DraftSchema = strictObject({
  title: TitleSchema,
  content: optional(ContentSchema),
  image: optional(ImageSchema),
  "image-src": optional(ImageSourceSchema),
  "image-description": optional(ImageDescriptionSchema),
});