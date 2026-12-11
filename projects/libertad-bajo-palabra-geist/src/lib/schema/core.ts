import { pipe, string, trim, uuid } from "valibot";

export const UUIDSchema = pipe(
	string("ID debe ser una cadena de texto."),
	trim(),
	uuid("ID debe ser un UUID.")
);
