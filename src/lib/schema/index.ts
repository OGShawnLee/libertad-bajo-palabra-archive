import * as v from "valibot";

const EmailSchema = v.pipe(
  v.string("Correo inválido."),
  v.email("Correo inválido."),
  v.minLength(3, "Correo debe tener al menos 3 caracteres."),
  v.maxLength(255, "Correo debe tener menos de 255 caracteres.")
);
const NameSchema = v.pipe(
  v.string("Nombre inválido."),
  v.minLength(8, "Nombre debe tener al menos 8 caracter."),
  v.maxLength(64, "Nombre debe tener menos de 64 caracteres.")
);
const DisplayNameSchema = v.pipe(
  v.string("Usuario inválido."),
  v.minLength(4, "Usuario debe tener al menos 4 caracter."),
  v.maxLength(16, "Usuario debe tener menos de 16 caracteres.")
);

export const AuthTokenSchema = v.object({
  id: v.pipe(v.string(), v.minLength(12))
});

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>;

export const SignUpSchema = v.object({
  name: NameSchema,
  "display-name": DisplayNameSchema,
  email: EmailSchema,
  password: v.pipe(
    v.string("Contraseña inválida."),
    v.minLength(8, "Contraseña debe tener al menos 8 caracteres."),
    v.maxLength(255, "Contraseña debe tener menos de 255 caracteres.")
  ),
  pin: v.pipe(
    v.string("Clave inválida."),
    v.length(5, "Clave debe tener 5 caracteres."),
  )
});

export const SignInSchema = v.pick(SignUpSchema, ["email", "password"]);