export function f(str: string, ...args: any[]) {
	return str
		.replace(/{(\d+)}/g, (match, number) => {
			return typeof args[number] !== 'undefined' ? args[number] : match;
		})
		.trim();
}

export const formatter = new Intl.DateTimeFormat('es-MX', {
	year: 'numeric',
	hour12: true,
	hour: '2-digit',
	minute: '2-digit',
	month: '2-digit',
	day: '2-digit'
});