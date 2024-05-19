import { maxLength, minLength, object, string, toCustom, toTrimmed } from 'valibot';

// text-area newlines are transformed to \r\n when submitted
// we normalise them back to \n before validation and saving
const normaliseNewLines = toCustom<string>((value) => { 
  return value.replace(/\r\n/g, '\n');
});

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
