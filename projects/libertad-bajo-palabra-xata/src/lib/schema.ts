import { maxLength, minLength, pipe, strictObject, string, transform, trim } from 'valibot';

// text-area newlines are transformed to \r\n when submitted
// we normalise them back to \n before validation and saving
const normaliseNewLines = transform<string, string>((value) => {
	return value.replace(/\r\n/g, '\n');
});

export const ArticleSchema = strictObject({
	title: pipe(
		string(),
		trim(),
		minLength(16, 'Titulo debe tener al menos 16 caracteres.'),
		maxLength(256, 'Titulo debe tener menos de 256 caracteres.'),
		normaliseNewLines
	),
	content: pipe(
		string(),
		trim(),
		minLength(256, 'Contenido debe tener al menos 256 caracteres.'),
		maxLength(4096, 'Contenido debe tener menos de 4096 caracteres.'),
		normaliseNewLines
	)
});
