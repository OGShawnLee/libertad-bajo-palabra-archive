import { instance, maxLength, maxSize, minLength, object, optional, pipe, string, trim } from "valibot"

const TitleSchema = pipe(
  string(),
  minLength(16, "Titulo debe tener al menos 16 caracteres"),
  maxLength(256, "Titulo debe tener menos de 128 caracteres"),
  trim()
);

const ContentSchema = pipe(
  string(),
  minLength(128, "Contenido debe tener al menos 256 caracteres"),
  maxLength(4096, "Contenido debe tener menos de 4096 caracteres"),
  trim()
);

const ImageSchema = pipe(
  instance(File, "Imagen debe ser un archivo"),
  // mimeType(["image/jpg, image/jpeg, image/png", "image/webp"], "Imagen debe ser un archivo de imagen"),
  maxSize(1024 * 1024 * 4, "Imagen debe pesar menos de 4MB")
);

const ImageDescriptionSchema = pipe(
  string(),
  minLength(6, "Descripción debe tener al menos 6 caracteres"),
  maxLength(256, "Descripción debe tener menos de 256 caracteres"),
  trim()
);

const ImageSourceSchema = pipe(
  string(),
  minLength(3, "Descripción debe tener al menos 3 caracteres"),
  maxLength(64, "URL de imagen debe tener menos de 256 caracteres"),
  trim()
);


export const ArticleSchema = object({
  title: TitleSchema,
  content: ContentSchema,
  image: ImageSchema,
  "image-description": ImageDescriptionSchema,
  "image-src": ImageSourceSchema
}); 

const ImageURLSchema = pipe(
  string(),
  minLength(3, "URL de imagen debe tener al menos 3 caracteres"),
  maxLength(256, "URL de imagen debe tener menos de 256 caracteres"),
  trim()
); 

export const DraftSchema = object({
  title: TitleSchema,
  content: optional(ContentSchema),
  image: optional(ImageSchema),
  "image-url": optional(ImageURLSchema),
  "image-description": optional(ImageDescriptionSchema),
  "image-src": optional(ImageSourceSchema)
});