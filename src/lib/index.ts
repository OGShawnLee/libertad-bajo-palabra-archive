export const formatter = new Intl.DateTimeFormat('es-MX', {
	month: 'long',
	day: '2-digit',
	hour: '2-digit',
	minute: '2-digit',
	hour12: true
});

export function join(base: string, additional: string) {
	return (base + ' ' + additional).trim();
}
