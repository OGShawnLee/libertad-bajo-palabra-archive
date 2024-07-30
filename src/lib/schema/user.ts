import * as v from "valibot";
import { purify } from "$lib";

export const AuthTokenSchema = v.object({
	id: v.pipe(v.string("ID debe ser una cadena de texto."), v.trim(), v.uuid("ID debe ser un UUID."))
});

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>;

const EmailSchema = v.pipe(
	v.string("Correo electrónico debe ser una cadena de texto."),
	v.trim(),
	v.email("Correo electrónico debe ser válido."),
	v.minLength(3, "Correo electrónico debe tener al menos 3 caracteres."),
	v.maxLength(64, "Correo electrónico debe tener como máximo 64 caracteres.")
);

const PasswordSchema = v.pipe(
	v.string("Contraseña debe ser una cadena de texto."),
	v.trim(),
	v.minLength(8, "Contraseña debe tener al menos 8 caracteres."),
	v.maxLength(128, "Contraseña debe tener como máximo 128 caracteres.")
);

export const SignInSchema = v.object({
	email: EmailSchema,
	password: PasswordSchema
});

const NameSchema = v.pipe(
	v.string("Nombre debe ser una cadena de texto."),
	v.trim(),
	v.minLength(20, "Nombre debe tener al menos 20 caracteres."),
	v.maxLength(64, "Nombre debe tener como máximo 64 caracteres.")
);

export const SignUpSchema = v.object({
	email: EmailSchema,
	password: PasswordSchema,
	name: NameSchema,
	"display-name": v.pipe(
		v.string("Usuario debe ser una cadena de texto."),
		v.trim(),
		v.minLength(4, "Usuario debe tener al menos 4 caracteres."),
		v.maxLength(16, "Usuario debe tener como máximo 16 caracteres.")
	),
	pin: v.pipe(v.string("Clave inválida."), v.length(5, "Clave debe tener 5 caracteres."))
});

export const UserSchema = v.object({
  name: v.optional(NameSchema),
  location: v.nullable(
    v.pipe(
      v.string('Ubicación debe ser una cadena de texto.'),
      v.minLength(6, 'Ubicación debe tener al menos 4 caracteres.'),
      v.maxLength(32, 'Ubicación debe tener menos de 32 caracteres.'),
      v.trim()
    )
  ),
  biography: v.nullable(
    v.pipe(
      v.string('Biografía debe ser una cadena de texto.'),
      v.minLength(32, 'Biografía debe tener al menos 32 caracteres.'),
      v.maxLength(2048, 'Biografía debe tener menos de 2048 caracteres.'),
      v.transform(purify)
    )
  )
});
