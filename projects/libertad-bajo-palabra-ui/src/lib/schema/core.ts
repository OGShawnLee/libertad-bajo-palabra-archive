import { pipe, safeParse, string, trim, uuid } from "valibot";

const UUIDSchema = pipe(
  string('La id no es una cadena de texto.'),
  trim(),
  uuid('La id no es una uuid valida.')
);

export function isUUID(value: unknown): value is string {
  return safeParse(UUIDSchema, value).success;
}