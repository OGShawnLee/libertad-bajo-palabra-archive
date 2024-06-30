import type { GEOReach } from "$lib/interfaces"
import { getEntriesOf, getKeysOf } from "$lib";
import { instance, maxLength, maxSize, minLength, object, optional, pipe, string, trim, picklist, check } from "valibot"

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

const ImageFileSchema = pipe(
  instance(File, "Imagen debe ser un archivo"),
  // mimeType(["image/jpg, image/jpeg, image/png", "image/webp"], "Imagen debe ser un archivo de imagen"),
  maxSize(1024 * 1024 * 4, "Imagen debe pesar menos de 4MB")
);

const ImageKeySchema = pipe(
  string(),
  minLength(12, "Clave de imagen debe tener al menos 12 caracteres"),
  trim()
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

const ImageURLSchema = pipe(
  string(),
  minLength(3, "URL de imagen debe tener al menos 3 caracteres"),
  maxLength(256, "URL de imagen debe tener menos de 256 caracteres"),
  trim()
);

/**
 * Object mapping of GEOReach values to their Spanish label
 * @field INTERNATIONAL - International
 * @field NATIONAL - Nacional
 * @field STATAL - Estatal
 * @field LOCAL - Local
*/
export const GEOReachLabel: {
  [P in GEOReach]: string
} = {
  INTERNATIONAL: "Internacional",
  NATIONAL: "Nacional",
  STATAL: "Estatal",
  LOCAL: "Local"
}

export const GEOReachPairings = getEntriesOf(GEOReachLabel);

const GEOReachSchema =
  picklist(getKeysOf(GEOReachLabel), "Alcance debe ser uno de los valores permitidos.");

export function getGEOReachValue(reach: GEOReach) {
  return { value: reach, label: GEOReachLabel[reach] };
}

/**
 * Article Schema
 * Used for loading articles from the db and loading them in the edit route
 * @field title - the title of the article
 * @field content - the content of the article
 * @field image - the image file to upload
 * @field image-key - the key of the image returned by uploadthing
 * @field image-url - the url of the image returned by uploadthing
 * @field image-description - the description of the image
 * @field image-src - the source of the image
 * @field geographic-reach - the geographic reach of the article (LOCAL, INTERNATIONAL, NATIONAL, STATE)
 * 
 * @note image is not requested from the db, it is only used for uploading a new image in the edit route
*/
export const ArticleSchema = object({
  title: TitleSchema,
  content: ContentSchema,
  image: optional(ImageFileSchema),
  "image-key": ImageKeySchema,
  "image-url": ImageURLSchema,
  "image-description": ImageDescriptionSchema,
  "image-src": ImageSourceSchema,
  "geographic-reach": GEOReachSchema
});

/**
 * Upload Article Schema
 * Used for uploading articles
 * @field title - the title of the article
 * @field content - the content of the article
 * @field image - the image file to upload
 * @field image-description - the description of the image
 * @field image-src - the source of the image
 * @field geographic-reach - the geographic reach of the article (INTERNATIONAL, NATIONAL, STATE)
*/
export const UploadArticleSchema = object({
  title: TitleSchema,
  content: ContentSchema,
  image: ImageFileSchema,
  "image-description": ImageDescriptionSchema,
  "image-src": ImageSourceSchema,
  "geographic-reach": GEOReachSchema
});

/**
 * Update Article Schema
 * Used for updating articles
 * @field title - the title of the article
 * @field content - the content of the article
 * @field image - the image optional file to upload and replace the old one with
 * @field image-key - the key of the original article image returned by uploadthing
 * @field image-url - the url of the original image returned by uploadthing
 * @field image-description - the description of the image
 * @field image-src - the source of the image
 * @field geographic-reach - the geographic reach of the article (INTERNATIONAL, NATIONAL, STATE)
 * 
 * @note if image is not provided, the original image will be kept. 
 * @note if image is provided, image-key and image-url must be present to delete the original image
*/
export const UpdateArticleSchema = object({
  title: TitleSchema,
  content: ContentSchema,
  image: optional(ImageFileSchema),
  "image-key": ImageKeySchema,
  "image-url": ImageURLSchema,
  "image-description": ImageDescriptionSchema,
  "image-src": ImageSourceSchema,
  "geographic-reach": GEOReachSchema
})

export const DraftSchema = object({
  title: TitleSchema,
  content: optional(ContentSchema),
  image: optional(ImageFileSchema),
  "image-url": optional(ImageURLSchema),
  "image-description": optional(ImageDescriptionSchema),
  "image-src": optional(ImageSourceSchema)
});