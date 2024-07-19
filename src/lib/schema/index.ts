import sanitize from "sanitize-html";
import * as v from "valibot";

const EmailSchema = v.pipe(
  v.string("Correo inválido."),
  v.trim(),
  v.email("Correo inválido."),
  v.minLength(3, "Correo debe tener al menos 3 caracteres."),
  v.maxLength(255, "Correo debe tener menos de 255 caracteres.")
);
const NameSchema = v.pipe(
  v.string("Nombre inválido."),
  v.trim(),
  v.minLength(8, "Nombre debe tener al menos 8 caracteres."),
  v.maxLength(64, "Nombre debe tener menos de 64 caracteres.")
);
const DisplayNameSchema = v.pipe(
  v.string("Usuario inválido."),
  v.trim(),
  v.minLength(4, "Usuario debe tener al menos 4 caracter."),
  v.maxLength(16, "Usuario debe tener menos de 16 caracteres.")
);

export const AuthTokenSchema = v.object({
  display_name: DisplayNameSchema,
});

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>;

export const SignUpSchema = v.object({
  name: NameSchema,
  "display-name": DisplayNameSchema,
  email: EmailSchema,
  password: v.pipe(
    v.string("Contraseña inválida."),
    v.trim(),
    v.minLength(8, "Contraseña debe tener al menos 8 caracteres."),
    v.maxLength(255, "Contraseña debe tener menos de 255 caracteres.")
  ),
  pin: v.pipe(
    v.string("Clave inválida."),
    v.length(5, "Clave debe tener 5 caracteres."),
  )
});
export const SignInSchema = v.pick(SignUpSchema, ["email", "password"]);

export const UserSchema = v.object({
  name: v.optional(NameSchema),
  location:
    v.nullable(
      v.pipe(
        v.string("Ubicación inválida."),
        v.minLength(6, "Ubicación debe tener al menos 4 caracteres."),
        v.maxLength(32, "Ubicación debe tener menos de 32 caracteres."),
        v.trim(),
      )
    ),
  biography: v.nullable(
    v.pipe(
      v.string("Biografía inválida."),
      v.minLength(32, "Biografía debe tener al menos 32 caracteres."),
      v.maxLength(1536, "Biografía debe tener menos de 1024 caracteres."),
      v.transform((biography) => {
        return sanitize(biography, {
          allowedTags: ["blockquote", "em", "h2", "p", "s", "strong", "u"],
          allowedClasses: {
            blockquote: ["tip-tap-blockquote"],
            h2: ["tip-tap-heading"],
            p: ["tip-tap-paragraph"],
            strong: ["tip-tap-bold"],
          }
        })
      })
    )),
});