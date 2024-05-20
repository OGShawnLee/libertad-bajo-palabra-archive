import { custom, email, maxLength, minLength, object, pick, string, toCustom, toTrimmed } from 'valibot';

// text-area newlines are transformed to \r\n when submitted
// we normalise them back to \n before validation and saving
const normaliseNewLines = toCustom<string>((value) => { 
  return value.replace(/\r\n/g, '\n');
});

function isStrongPassword(value: string): boolean {
  const hasUpperCase = /[A-Z]/.test(value);
  const hasLowerCase = /[a-z]/.test(value);
  const hasNumber = /[0-9]/.test(value);

  return hasUpperCase && hasLowerCase && hasNumber;
}

export const newsSchema = object({
  title: string([
    toTrimmed(),
    minLength(32, 'Titulo debe tener al menos 32 caracteres.'),
    maxLength(512, 'Titulo debe tener menos de 512 caracteres.'),
    normaliseNewLines
  ]),
  content: string([
    toTrimmed(),
    minLength(256, 'Contenido debe tener al menos 256 caracteres.'),
    maxLength(4096, 'Contenido debe tener menos de 4096 caracteres.'),
    normaliseNewLines
  ]),
});

export const userSchema = object({
  name: string([
    toTrimmed(),
    minLength(3, 'Nombre debe tener al menos 3 caracteres.'),
    maxLength(32, 'Nombre debe tener menos de 32 caracteres.'),
  ]),
  email: string([
    toTrimmed(),
    minLength(6, 'Correo debe tener al menos 6 caracteres.'),
    maxLength(64, 'Correo debe tener menos de 64 caracteres.'),
    email('Correo no es valido.'),
  ]),
  password: string([
    toTrimmed(),
    minLength(8, 'Contraseña debe tener al menos 8 caracteres.'),
    maxLength(64, 'Contraseña debe tener menos de 64 caracteres.'),
    custom(isStrongPassword, 'Contraseña debe de contener al menos una letra mayúscula, una minúscula y un número.')
  ]),
});

export const loginSchema = pick(userSchema, ['email', 'password']);
